# Family accounts implementation plan

**Spec:** `docs/superpowers/specs/2026-12-31-family-accounts-design.md`

1. **Database** (`supabase-schema-family.sql`): tables, `my_family()`, `record_practice()`, invites, removal, report batch and claims. Test: `tests/family-sql.test.mjs`.
2. **Server functions** (`supabase/functions/`): `family` creates children and resets passwords; `weekly-report` sends email through Resend. Test: `tests/report.test.mjs`.
3. **Practice recording**: `progress.js`, `unit-engine.js`, `story.js`.
4. **Pages**: username sign-in (`auth.js`), Family card (`family.js`), `unsubscribe.html`.
5. **Words**: privacy policy, terms, `SETUP.md`, `README.md`.

**Review focus:** a parent reading someone else's child; a child account acting as a parent; duplicate emails when the job retries; names containing HTML; siblings on one device.
