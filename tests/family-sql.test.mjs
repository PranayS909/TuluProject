// Runs every schema file in an in-memory Postgres and checks the family
// rules. Run with: npm install && npm test
import test, { before } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { PGlite } from '@electric-sql/pglite';

const db = new PGlite();
const id = (n) => `00000000-0000-4000-8000-${String(n).padStart(12, '0')}`;
const [MUM, DAD, STRANGER, ANU, RAVI] = [1, 2, 3, 4, 5].map(id);
const file = (name) => readFile(new URL(`../${name}`, import.meta.url), 'utf8');

const one = async (sql, args) => Object.values((await db.query(sql, args)).rows[0] ?? {})[0];
// Runs a query the way the browser would: as a signed-in user.
async function as(user, sql, args, role = 'authenticated') {
  await db.query(`select set_config('test.uid', $1, false)`, [user ?? '']);
  await db.exec(`set role ${role}`);
  try { return await one(sql, args); } finally { await db.exec('reset role'); }
}
const addUser = (user, name) => db.query(
  `insert into auth.users (id, email, raw_user_meta_data) values ($1, $2, $3)`,
  [user, `${name}@example.com`, { full_name: name }]);
const addChild = async (parent, child, name) => {
  await addUser(child, name);
  await as(null, 'select register_child($1, $2, $3, $4)', [parent, child, name.toLowerCase(), name], 'service_role');
};
const today = () => one('select tulu_today()::text');
const week = (child, end) => one('select child_week($1, $2)', [child, end]);

before(async () => {
  await db.exec(`
    create role anon; create role authenticated; create role service_role bypassrls;
    create schema auth;
    grant usage on schema auth to anon, authenticated, service_role;
    create table auth.users (id uuid primary key, email text, raw_user_meta_data jsonb);
    create function auth.uid() returns uuid language sql stable
      as $$ select nullif(current_setting('test.uid', true), '')::uuid $$;
    alter default privileges in schema public grant all on tables to anon, authenticated, service_role;
    alter default privileges in schema public grant all on functions to anon, authenticated, service_role;`);
  for (const f of ['supabase-schema.sql', 'supabase-schema-enrollments.sql', 'supabase-schema-progress.sql',
    'supabase-schema-units-v2.sql', 'supabase-schema-account.sql', 'supabase-schema-suggestions.sql',
    'supabase-schema-family.sql', 'supabase-schema-family.sql',
    'supabase-schema-study-time.sql', 'supabase-schema-study-time.sql']) await db.exec(await file(f)); // family twice: safe to re-run
  await addUser(MUM, 'Mum'); await addUser(DAD, 'Dad'); await addUser(STRANGER, 'Stranger');
  await addChild(MUM, ANU, 'Anu');
});

test('study time adds up per day, within limits, and is private', async () => {
  await as(STRANGER, 'select add_study_time(90)');
  await as(STRANGER, 'select add_study_time(30)');
  await as(STRANGER, 'select add_study_time(-50)');
  assert.equal(await as(STRANGER, 'select seconds from study_time'), 120);
  assert.equal(await as(MUM, 'select count(*)::int from study_time'), 0);
  await as(STRANGER, 'select add_study_time(999999)');
  assert.equal(await as(STRANGER, 'select seconds from study_time'), 120 + 3600);
  await assert.rejects(as(STRANGER, 'update study_time set seconds = 1'), /permission denied/);
  await assert.rejects(as(null, 'select add_study_time(5)', [], 'anon'), /permission denied/);
});

test('practice and XP show up for the parent', async () => {
  await as(ANU, `select record_practice('unit-2')`);
  await as(ANU, `select complete_unit('unit-1')`);
  await as(ANU, `select complete_unit('unit-1')`); // a replay earns nothing
  const fam = await as(MUM, 'select my_family()');
  const w = fam.children[0].week;
  assert.deepEqual([w.name, w.days, w.xp, w.finished, w.working_on, w.quiet_weeks], ['Anu', 1, 100, ['unit-1'], 'unit-2', 0]);
});

test('only child accounts have practice recorded, and only known activities', async () => {
  await as(MUM, `select record_practice('unit-2')`);
  assert.equal(await one('select count(*)::int from practice_log where user_id = $1', [MUM]), 0);
  await assert.rejects(as(ANU, `select record_practice('nonsense')`), /unknown activity/);
});

test('a child sees who follows them and cannot act as a parent', async () => {
  assert.deepEqual(await as(ANU, 'select my_family()'), { is_child: true, username: 'anu', parents: ['Mum'] });
  await assert.rejects(as(ANU, 'select set_weekly_report(true)'), /not allowed/);
  await assert.rejects(as(ANU, 'select delete_my_account()'), /Ask your parent/);
  assert.equal(await as(null, 'select can_add_child($1)', [ANU], 'service_role'), false);
});

test('strangers and direct calls are refused', async () => {
  assert.deepEqual((await as(STRANGER, 'select my_family()')).children, []);
  await assert.rejects(as(STRANGER, 'select create_family_invite($1)', [ANU]), /not allowed/);
  await assert.rejects(as(STRANGER, 'select remove_child($1)', [ANU]), /not allowed/);
  for (const sql of [`child_week('${ANU}', current_date)`, `erase_account('${ANU}')`, `unlink_child('${MUM}', '${ANU}')`,
    `register_child('${STRANGER}', '${ANU}', 'x', 'x')`, 'reports_due(current_date)', `is_parent_of('${MUM}', '${ANU}')`]) {
    await assert.rejects(as(STRANGER, `select ${sql}`), /permission denied/, sql);
  }
  for (const t of ['family_links', 'family_invites', 'report_settings', 'report_log', 'practice_log']) {
    await assert.rejects(as(STRANGER, `select * from ${t}`), /permission denied/, t);
  }
  await assert.rejects(as(ANU, 'update profiles set is_child = false where id = auth.uid()'), /permission denied/);
});

test('an invite links one second parent, once', async () => {
  const code = await as(MUM, 'select create_family_invite($1)', [ANU]);
  assert.match(code, /^[0-9A-F]{10}$/);
  await assert.rejects(as(DAD, `select accept_family_invite('WRONG')`), /wrong or has expired/);
  await as(DAD, 'select accept_family_invite($1)', [` ${code.toLowerCase()} `]);
  await assert.rejects(as(STRANGER, 'select accept_family_invite($1)', [code]), /wrong or has expired/);
  await assert.rejects(as(MUM, 'select create_family_invite($1)', [ANU]), /two parents/);
  assert.equal((await as(MUM, 'select my_family()')).children[0].other_parent, 'Dad');
});

test('expired codes do not work', async () => {
  await addChild(MUM, RAVI, 'Ravi');
  const code = await as(MUM, 'select create_family_invite($1)', [RAVI]);
  await db.exec(`update family_invites set expires_at = now() - interval '1 minute'`);
  await assert.rejects(as(DAD, 'select accept_family_invite($1)', [code]), /expired/);
});

test('reports go only to parents who asked, and only once', async () => {
  const end = await today();
  const due = () => as(null, 'select reports_due($1)', [end], 'service_role');
  assert.deepEqual(await due(), []);
  await as(MUM, 'select set_weekly_report(true)');
  const [r] = await due();
  assert.equal(r.email, 'Mum@example.com');
  assert.deepEqual(r.children.map((c) => c.name), ['Anu', 'Ravi']);
  const claim = () => as(null, 'select claim_reports($1, $2)', [[MUM], end], 'service_role');
  assert.equal(await claim(), MUM);
  assert.equal(await claim(), undefined);
  assert.deepEqual(await due(), []);
  await as(null, 'select release_reports($1, $2)', [[MUM], end], 'service_role');
  assert.equal((await due()).length, 1);
  assert.equal(await as(null, 'select unsubscribe_reports($1)', [r.token], 'anon'), true);
  assert.deepEqual(await due(), []);
});

test('a child drops out after four quiet weeks', async () => {
  await as(MUM, 'select set_weekly_report(true)');
  await db.query(`update practice_log set day = '2027-01-02' where user_id = $1`, [ANU]); // a Saturday
  await db.query(`update profiles set created_at = '2020-01-01' where id = $1`, [RAVI]);
  const due = (end) => as(null, 'select reports_due($1)', [end], 'service_role');
  assert.equal((await week(ANU, '2027-01-03')).days, 1);
  for (const d of ['2027-01-10', '2027-01-17', '2027-01-24', '2027-01-31']) {
    assert.deepEqual((await due(d))[0].children.map((c) => c.name), ['Anu'], d);
  }
  assert.deepEqual(await due('2027-02-07'), []);
});

test('the account goes when the last parent leaves', async () => {
  const exists = (u) => one('select count(*)::int from auth.users where id = $1', [u]);
  assert.equal(await as(MUM, 'select remove_child($1)', [ANU]), false); // Dad is still linked
  assert.equal(await exists(ANU), 1);
  await as(DAD, 'select delete_my_account()');
  assert.equal(await exists(ANU), 0);
  assert.equal(await exists(DAD), 0);
  assert.equal(await as(MUM, 'select remove_child($1)', [RAVI]), true);
  assert.equal(await exists(RAVI), 0);
  assert.equal(await exists(MUM), 1);
});

test('six children is the limit', async () => {
  for (let i = 10; i < 16; i++) await addChild(MUM, id(i), `Kid${i}`);
  await assert.rejects(addChild(MUM, id(16), 'Kid16'), /not allowed/);
});
