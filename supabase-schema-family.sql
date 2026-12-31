-- ===================================================================
-- Family accounts and the weekly report. Run this in Supabase
-- (Dashboard -> SQL Editor -> New query -> Run) AFTER all the other
-- schema files. It is safe to run again. See SETUP.md, section 11.
--
-- Parents create their children's accounts (through the `family` Edge
-- Function), so a child needs no email. None of the tables below can be
-- read or written from the browser directly: everything goes through
-- the functions, which check who is asking.
-- ===================================================================

-- 1. Tables ---------------------------------------------------------
alter table public.profiles add column if not exists is_child boolean not null default false;
alter table public.profiles add column if not exists username text unique;

create table if not exists public.family_links (
  parent_id uuid not null references public.profiles (id) on delete cascade,
  child_id  uuid not null references public.profiles (id) on delete cascade,
  consent_at timestamptz not null default now(),  -- when they confirmed they're a parent or guardian
  primary key (parent_id, child_id),
  check (parent_id <> child_id)
);
create index if not exists family_links_child on public.family_links (child_id);

-- One-time codes for adding a second parent.
create table if not exists public.family_invites (
  child_id uuid primary key references public.profiles (id) on delete cascade,
  code text not null unique,
  expires_at timestamptz not null
);

create table if not exists public.report_settings (
  parent_id uuid primary key references public.profiles (id) on delete cascade,
  enabled boolean not null default false,
  unsubscribe_token uuid not null unique default gen_random_uuid()
);

-- One row per report sent, so a retry never emails anyone twice.
create table if not exists public.report_log (
  parent_id uuid not null references public.profiles (id) on delete cascade,
  week_end date not null,
  claimed_at timestamptz not null default now(),
  primary key (parent_id, week_end)
);

-- What a child practised each day (child accounts only).
create table if not exists public.practice_log (
  user_id uuid not null references public.profiles (id) on delete cascade,
  day date not null,
  activity text not null,   -- a unit key, 'story-red', 'story-bisu', or 'xp'
  steps integer not null default 0,
  xp integer not null default 0,
  updated_at timestamptz not null default now(),
  primary key (user_id, day, activity)
);

alter table public.family_links    enable row level security;
alter table public.family_invites  enable row level security;
alter table public.report_settings enable row level security;
alter table public.report_log      enable row level security;
alter table public.practice_log    enable row level security;
-- No policies on purpose, and no direct access either.
revoke all on public.family_links, public.family_invites, public.report_settings,
              public.report_log, public.practice_log from anon, authenticated;

create or replace function public.tulu_today()
returns date language sql stable set search_path = ''
as $$ select (now() at time zone 'Asia/Kolkata')::date $$;

-- 2. Recording practice ---------------------------------------------
create or replace function public.record_practice(p_activity text)
returns void
language plpgsql security definer set search_path = public
as $$
begin
  if p_activity is null or p_activity not in (
    'unit-1', 'unit-2', 'unit-questions', 'unit-body', 'unit-market', 'unit-home',
    'unit-verbs', 'unit-3', 'unit-4', 'unit-5', 'story-red', 'story-bisu') then
    raise exception 'unknown activity';
  end if;
  insert into public.practice_log (user_id, day, activity, steps)
  select p.id, public.tulu_today(), p_activity, 1
  from public.profiles p where p.id = auth.uid() and p.is_child
  on conflict (user_id, day, activity) do update
    set steps = least(practice_log.steps + 1, 1000), updated_at = now();
end;
$$;

-- complete_unit() is the only thing that raises XP, so watching the
-- profile gives the week's XP without repeating the XP amounts here.
create or replace function public.log_child_xp()
returns trigger
language plpgsql security definer set search_path = public
as $$
begin
  insert into public.practice_log (user_id, day, activity, xp)
  values (new.id, public.tulu_today(), 'xp', new.xp - old.xp)
  on conflict (user_id, day, activity) do update
    set xp = practice_log.xp + excluded.xp, updated_at = now();
  return null;
end;
$$;
drop trigger if exists log_child_xp on public.profiles;
create trigger log_child_xp after update of xp on public.profiles
  for each row when (new.is_child and new.xp > old.xp)
  execute function public.log_child_xp();

-- 3. One child's week (internal) ------------------------------------
create or replace function public.child_week(p_child uuid, p_end date)
returns json
language sql stable security definer set search_path = public
as $$
  select json_build_object(
    'id', p.id,
    'name', coalesce(nullif(trim(p.full_name), ''), p.username),
    'username', p.username,
    'xp_total', p.xp,
    'days', (select count(distinct day) from practice_log
             where user_id = p.id and day between p_end - 6 and p_end),
    'xp', (select coalesce(sum(xp), 0) from practice_log
           where user_id = p.id and day between p_end - 6 and p_end),
    'streak', case when p.last_active_on >= p_end - 1 then p.streak else 0 end,
    'finished', (select coalesce(json_agg(unit_key order by completed_at), '[]'::json)
                 from unit_completions where user_id = p.id
                 and (completed_at at time zone 'Asia/Kolkata')::date between p_end - 6 and p_end),
    'working_on', (select l.activity from practice_log l
                   where l.user_id = p.id and l.day between p_end - 6 and p_end
                   and l.activity like 'unit-%'
                   and not exists (select 1 from unit_completions c
                                   where c.user_id = p.id and c.unit_key = l.activity)
                   order by l.updated_at desc limit 1),
    'stories', (select coalesce(json_agg(distinct activity), '[]'::json) from practice_log
                where user_id = p.id and day between p_end - 6 and p_end
                and activity like 'story-%'),
    -- whole weeks since they last practised (or since the account was made)
    'quiet_weeks', greatest(0, (p_end - coalesce(
        (select max(day) from practice_log where user_id = p.id and day <= p_end),
        (p.created_at at time zone 'Asia/Kolkata')::date)) / 7)
  )
  from profiles p where p.id = p_child and p.is_child;
$$;

-- 4. For the dashboard ----------------------------------------------
create or replace function public.my_family()
returns json
language plpgsql stable security definer set search_path = public
as $$
declare
  v_user uuid := auth.uid();
  v_me public.profiles;
begin
  select * into v_me from profiles where id = v_user;
  if v_me.id is null then raise exception 'not signed in'; end if;

  if v_me.is_child then
    return json_build_object('is_child', true, 'username', v_me.username, 'parents',
      (select coalesce(json_agg(coalesce(nullif(trim(p.full_name), ''), 'Your parent')), '[]'::json)
       from family_links f join profiles p on p.id = f.parent_id where f.child_id = v_user));
  end if;

  return json_build_object(
    'is_child', false,
    'reports', coalesce((select enabled from report_settings where parent_id = v_user), false),
    'children', (select coalesce(json_agg(json_build_object(
        'week', child_week(f.child_id, tulu_today()),
        'other_parent', (select coalesce(nullif(trim(p.full_name), ''), 'Another parent')
                         from family_links o join profiles p on p.id = o.parent_id
                         where o.child_id = f.child_id and o.parent_id <> v_user limit 1)
      ) order by f.consent_at), '[]'::json)
      from family_links f where f.parent_id = v_user));
end;
$$;

create or replace function public.set_weekly_report(p_enabled boolean)
returns void
language plpgsql security definer set search_path = public
as $$
begin
  if not exists (select 1 from profiles where id = auth.uid() and not is_child) then
    raise exception 'not allowed';
  end if;
  insert into report_settings (parent_id, enabled) values (auth.uid(), coalesce(p_enabled, false))
  on conflict (parent_id) do update set enabled = excluded.enabled;
end;
$$;

-- Used by the link in each email; the token is the proof.
create or replace function public.unsubscribe_reports(p_token uuid)
returns boolean
language plpgsql security definer set search_path = public
as $$
begin
  update report_settings set enabled = false where unsubscribe_token = p_token;
  return found;
end;
$$;

-- 5. A second parent ------------------------------------------------
create or replace function public.create_family_invite(p_child uuid)
returns text
language plpgsql security definer set search_path = public
as $$
declare v_code text;
begin
  if not exists (select 1 from family_links where parent_id = auth.uid() and child_id = p_child) then
    raise exception 'not allowed';
  end if;
  if (select count(*) from family_links where child_id = p_child) >= 2 then
    raise exception 'This child already has two parents linked.';
  end if;
  v_code := upper(left(replace(gen_random_uuid()::text, '-', ''), 10));
  insert into family_invites (child_id, code, expires_at)
  values (p_child, v_code, now() + interval '24 hours')
  on conflict (child_id) do update set code = excluded.code, expires_at = excluded.expires_at;
  return v_code;
end;
$$;

create or replace function public.accept_family_invite(p_code text)
returns void
language plpgsql security definer set search_path = public
as $$
declare v_child uuid;
begin
  if not exists (select 1 from profiles where id = auth.uid() and not is_child) then
    raise exception 'not allowed';
  end if;
  -- deleting the row uses the code up, even if two people try at once
  delete from family_invites
    where code = upper(regexp_replace(coalesce(p_code, ''), '[^0-9a-zA-Z]', '', 'g')) and expires_at > now()
    returning child_id into v_child;
  if v_child is null then raise exception 'That code is wrong or has expired.'; end if;
  perform 1 from profiles where id = v_child for update;
  if exists (select 1 from family_links where child_id = v_child and parent_id = auth.uid()) then
    raise exception 'You are already linked to this child.';
  end if;
  if (select count(*) from family_links where child_id = v_child) >= 2 then
    raise exception 'This child already has two parents linked.';
  end if;
  if (select count(*) from family_links where parent_id = auth.uid()) >= 6 then
    raise exception 'You can add up to 6 children.';
  end if;
  insert into family_links (parent_id, child_id) values (auth.uid(), v_child);
end;
$$;

-- 6. Removing and deleting ------------------------------------------
create or replace function public.erase_account(p_user uuid)
returns void
language plpgsql security definer set search_path = public
as $$
begin
  if to_regclass('public.suggestions') is not null then
    execute 'update public.suggestions set display_name = null, user_id = null where user_id = $1' using p_user;
  end if;
  delete from auth.users where id = p_user;
end;
$$;

-- Unlinks one parent. Returns true if that also deleted the child's account.
create or replace function public.unlink_child(p_parent uuid, p_child uuid)
returns boolean
language plpgsql security definer set search_path = public
as $$
begin
  perform 1 from profiles where id = p_child for update;  -- two parents leaving at once
  delete from family_links where parent_id = p_parent and child_id = p_child;
  if not found then raise exception 'not allowed'; end if;
  delete from family_invites where child_id = p_child;
  if exists (select 1 from family_links where child_id = p_child) then return false; end if;
  perform erase_account(p_child);
  return true;
end;
$$;

create or replace function public.remove_child(p_child uuid)
returns boolean
language plpgsql security definer set search_path = public
as $$
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  return unlink_child(auth.uid(), p_child);
end;
$$;

-- Replaces the version in supabase-schema-account.sql: a child can't
-- delete their account, and a parent's deletion takes along any child
-- who has no other parent.
create or replace function public.delete_my_account()
returns void
language plpgsql security definer set search_path = public
as $$
declare v_child uuid;
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  if exists (select 1 from profiles where id = auth.uid() and is_child) then
    raise exception 'Ask your parent to delete this account.';
  end if;
  for v_child in select child_id from family_links where parent_id = auth.uid() order by child_id loop
    perform unlink_child(auth.uid(), v_child);
  end loop;
  perform erase_account(auth.uid());
end;
$$;

-- 7. Server only: called by the Edge Functions ----------------------
create or replace function public.can_add_child(p_parent uuid)
returns boolean
language sql stable security definer set search_path = public
as $$
  select exists (select 1 from profiles where id = p_parent and not is_child)
     and (select count(*) from family_links where parent_id = p_parent) < 6;
$$;

create or replace function public.register_child(p_parent uuid, p_child uuid, p_username text, p_name text)
returns void
language plpgsql security definer set search_path = public
as $$
begin
  perform 1 from profiles where id = p_parent for update;
  if not can_add_child(p_parent) then raise exception 'not allowed'; end if;
  update profiles set is_child = true, username = p_username, full_name = p_name, email = null
    where id = p_child;
  if not found then raise exception 'child profile missing'; end if;
  insert into family_links (parent_id, child_id) values (p_parent, p_child);
end;
$$;

create or replace function public.is_parent_of(p_parent uuid, p_child uuid)
returns boolean
language sql stable security definer set search_path = public
as $$ select exists (select 1 from family_links where parent_id = p_parent and child_id = p_child); $$;

-- Everyone still due a report for the week, with their children's data.
create or replace function public.reports_due(p_end date)
returns json
language sql stable security definer set search_path = public
as $$
  select coalesce(json_agg(r), '[]'::json) from (
    select p.id as parent_id, p.email, s.unsubscribe_token as token,
      (select json_agg(w order by w ->> 'name') from family_links f
         cross join lateral child_week(f.child_id, p_end) w
        where f.parent_id = p.id and (w ->> 'quiet_weeks')::int <= 4) as children
    from report_settings s join profiles p on p.id = s.parent_id
    where s.enabled and p.email is not null and not p.is_child
      and not exists (select 1 from report_log l where l.parent_id = p.id and l.week_end = p_end)
  ) r where r.children is not null;
$$;

-- Marks reports as being sent; returns only the parents newly claimed.
create or replace function public.claim_reports(p_parents uuid[], p_end date)
returns setof uuid
language sql security definer set search_path = public
as $$
  insert into report_log (parent_id, week_end)
  select unnest(p_parents), p_end on conflict do nothing returning parent_id;
$$;

create or replace function public.release_reports(p_parents uuid[], p_end date)
returns void
language sql security definer set search_path = public
as $$ delete from report_log where parent_id = any (p_parents) and week_end = p_end; $$;

-- 8. Who may call what ----------------------------------------------
revoke all on function
  public.record_practice(text), public.log_child_xp(), public.child_week(uuid, date), public.my_family(),
  public.set_weekly_report(boolean), public.unsubscribe_reports(uuid),
  public.create_family_invite(uuid), public.accept_family_invite(text),
  public.erase_account(uuid), public.unlink_child(uuid, uuid), public.remove_child(uuid),
  public.delete_my_account(), public.can_add_child(uuid),
  public.register_child(uuid, uuid, text, text), public.is_parent_of(uuid, uuid),
  public.reports_due(date), public.claim_reports(uuid[], date), public.release_reports(uuid[], date)
  from public, anon, authenticated;

grant execute on function
  public.record_practice(text), public.my_family(), public.set_weekly_report(boolean),
  public.create_family_invite(uuid), public.accept_family_invite(text),
  public.remove_child(uuid), public.delete_my_account()
  to authenticated;
grant execute on function public.unsubscribe_reports(uuid) to anon, authenticated;
grant execute on function
  public.can_add_child(uuid), public.register_child(uuid, uuid, text, text),
  public.is_parent_of(uuid, uuid), public.reports_due(date),
  public.claim_reports(uuid[], date), public.release_reports(uuid[], date)
  to service_role;
