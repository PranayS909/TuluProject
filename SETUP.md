# Setting up Supabase for the Tulu registration page

This connects `register.html` (email/password signup + "Continue with
Google") to a real backend that stores your users.

## 1. Create the project

1. Go to https://supabase.com and sign in (GitHub login is easiest).
2. Click **New project**.
3. Pick an organization, give the project a name (e.g. `tulu-app`),
   set a database password (save it somewhere), pick a region close
   to your users, and click **Create new project**. Wait ~2 minutes
   for it to provision.

## 2. Get your API key

1. In the project, go to **Project Settings** (gear icon) → **API**.
2. Copy the **Project URL** and the **anon / public** key.
3. Open `auth.js` and paste them in at the top:
   ```js
   const SUPABASE_URL = "https://xxxxxxxx.supabase.co";
   const SUPABASE_ANON_KEY = "eyJhbGciOi...";
   ```
   The anon key is meant to be public/client-side — it's restricted
   by the Row Level Security rules you set up in step 4.

## 3. Create the database table

1. In the dashboard, open **SQL Editor** → **New query**.
2. Paste in the contents of `supabase-schema.sql` (included alongside
   this file) and click **Run**.
3. This creates a `profiles` table, locks it down with Row Level
   Security, and adds a trigger so that **every new sign-up
   (email/password or Google) automatically gets a row** — you don't
   need any extra code in the app to "add the user" yourself.

## 4. Turn on email/password auth (on by default)

1. Go to **Authentication** → **Providers**.
2. Confirm **Email** is enabled.
3. Under **Authentication** → **Settings**, decide whether you want
   **Confirm email** on or off:
   - **On** (default, recommended): users get a confirmation email
     before they can log in. `register.html` already handles this —
     it shows "Check your email to confirm."
   - **Off**: users are logged in immediately after signing up.

## 5. Turn on Google login

1. **Create a Google OAuth client:**
   - Go to https://console.cloud.google.com/apis/credentials
   - Create a project (or pick an existing one).
   - Click **Create credentials** → **OAuth client ID**.
   - If prompted, configure the **OAuth consent screen** first
     (External, add your app name + your email, no special scopes needed).
   - Application type: **Web application**.
   - Under **Authorized redirect URIs**, add:
     ```
     https://<your-project-ref>.supabase.co/auth/v1/callback
     ```
     (Find `<your-project-ref>` in your Supabase Project URL.)
   - Click **Create**. Copy the **Client ID** and **Client secret**.

2. **Add them to Supabase:**
   - In Supabase: **Authentication** → **Providers** → **Google**.
   - Toggle it on, paste in the **Client ID** and **Client secret**
     from Google, and click **Save**.

3. **Set your site URLs** (so redirects after login go to the right
   place):
   - **Authentication** → **URL Configuration**.
   - **Site URL**: your production URL (e.g. `https://your-site.com`).
   - **Redirect URLs**: add both your production URL and, while
     testing locally, something like `http://localhost:5500` or
     wherever you serve the files from (whatever `index.html`'s URL
     is during local testing).

## 5b. Turn on "Forgot password"

The sign-in page has a **Forgot password?** link (in Log in mode). It
emails a reset link that opens `reset-password.html`, where the learner
picks a new password.

1. **Authentication** → **URL Configuration** → **Redirect URLs**: add
   the reset page for every address the site runs on, e.g.
   `https://your-site.com/reset-password.html` and, while testing,
   `http://127.0.0.1:5501/reset-password.html`. If it isn't listed,
   Supabase ignores it and sends people to the Site URL instead.
2. Optional: **Authentication** → **Emails** → **Reset Password** lets
   you reword the email. Keep the `{{ .ConfirmationURL }}` link in it.
3. Supabase's built-in email sender only sends a few emails per hour,
   for testing. Before real learners use it, set up your own SMTP
   provider under **Authentication** → **Emails** → **SMTP Settings**.
4. Each link works only once and expires after a while (1 hour by
   default). An old or used link shows "This link has expired" with a
   button to request a new one.

## 6. Test it

1. Serve the folder locally (e.g. `npx serve`, or the VS Code "Live
   Server" extension — opening `index.html` directly as a `file://`
   URL won't work with OAuth redirects).
2. Click **GET STARTED** on the homepage → you land on
   `register.html`.
3. Try creating an account with email/password, and try **Continue
   with Google**.
4. In the Supabase dashboard, check **Authentication** → **Users**
   (the login exists) and **Table Editor** → `profiles` (the profile
   row was auto-created by the trigger).

## 7. The dashboard

`register.html` now redirects to **`dashboard.html`** after a
successful sign-up or login (instead of straight to the homepage).

- `account-shared.js` (used by the dashboard and settings) has the same `SUPABASE_URL` / `SUPABASE_ANON_KEY` —
  paste them in there too.
- It checks for a logged-in session on load and bounces back to
  `register.html` if there isn't one, so it's not publicly viewable.
- It reads `xp` and `streak` straight from the `profiles` row and
  computes **Level** as `floor(xp / 500) + 1`.
- **Badges** are computed client-side from xp/streak thresholds
  (defined at the top of `dashboard.js`) — no extra table needed yet.
- The **weekly streak row** is a visual approximation built from the
  `streak` number (marks the last N days). For a fully accurate
  calendar you'd want a `daily_activity` table logging one row per
  active day — happy to add that when lesson completion is wired up.

**Important gap to know about:** nothing currently *increments*
`xp` or `streak` in the database — the roadmap/lessons on the
homepage are still static front-end data, not connected to Supabase.
Right now every new user's dashboard will show `0` for both until you
add that logic (e.g. an update to `profiles.xp`/`profiles.streak`
whenever a lesson node is completed). Ask me when you're ready to
wire that up.

## 8. Courses on the dashboard

The dashboard is the home page for signed-in learners. It lists all ten
practice units under **Your course**.

1. Run `supabase-schema-enrollments.sql` in the SQL Editor (same way
   as the first schema file) — it adds an `enrollments` table with
   RLS so users can only see/add their own rows.
2. Clicking **Start** on a unit inserts a row into `enrollments` for
   that user, then opens the unit. Next time they visit the
   dashboard, that unit shows **Continue →** (or **Review** once it's
   complete).

## 9. Saving progress (XP and streaks)

When a learner finishes a unit, the practice page (via `progress.js`)
calls a database function that awards XP and updates their streak.

1. Run `supabase-schema-progress.sql` in the SQL Editor, **after** the
   two files above. It:
   - adds a `unit_completions` table and a `last_active_on` column,
   - creates the `complete_unit()` function, which awards a fixed
     amount of XP per unit (once) and keeps the daily streak,
   - stops the website from editing `xp` and `streak` directly, so
     learners can't give themselves points from the browser. They can
     still edit their name and avatar.
2. XP per unit is set inside `complete_unit()`. To add a unit 6, add a
   line there as well as creating `unit6.html` / `unit6.js`.
3. Learners who aren't signed in still get their progress remembered
   on their own device; the homepage course list uses that.

## 10. Account settings (edit name, change password, delete account)

The **Your account** card on the Settings page (`settings.html`, opened from the
profile icon) lets learners change their name,
change their password, and delete their account.

1. Run `supabase-schema-account.sql` in the SQL Editor. It adds a
   `delete_my_account()` function: the browser can't delete users by
   itself, so this does it, but only for the person who is signed in.
   Deleting removes the sign-in, profile, enrollments and unit
   completions. Suggestions stay, with the name and account link removed.
2. Editing the name needs nothing extra (the profile update is allowed
   by the rules in `supabase-schema-progress.sql`).
3. **Change password** opens `reset-password.html`, so make sure that
   page is in your Redirect URLs (section 5b).
4. Test deletion with a throwaway account first. If Supabase reports a
   permissions error on `auth.users`, your project doesn't let database
   functions delete users; deletion would then need a small Supabase
   Edge Function using the service-role key instead.

## 11. Family accounts and the weekly report

Parents add children from the **Family** card on the Settings page. Children
sign in with a username, so they don't need an email.

**Database.** Run `supabase-schema-family.sql` in the SQL Editor, after
all the other schema files (including `supabase-schema-units-v2.sql` and
the suggestions one). If you ever re-run `supabase-schema-account.sql`,
run this one again afterwards: it replaces `delete_my_account()`.

**Email service.** Create a [Resend](https://resend.com) account, verify a
domain you own under **Domains**, and create an API key.

**Server functions.** With the
[Supabase CLI](https://supabase.com/docs/guides/cli), from this folder:

```bash
npx supabase login
npx supabase link --project-ref <your-project-ref>
npx supabase secrets set CRON_SECRET=<a long random password> RESEND_API_KEY=<your key> SITE_URL=https://your-site.com "REPORT_FROM=Learn Tulu <reports@your-site.com>"
npx supabase functions deploy family weekly-report
```

**Try it before scheduling.** This emails every parent who has turned
the report on, once per week at most:

```bash
curl -X POST https://<your-project-ref>.supabase.co/functions/v1/weekly-report -H "x-cron-secret: <the same CRON_SECRET>"
```

It answers with how many were sent. Before the first Sunday it covers the
week up to last Sunday. To send a week again while testing, empty the
`report_log` table.

**Schedule.** Under **Integrations**, turn on `pg_cron` and `pg_net`.
Then run this in the SQL Editor with your own values:

```sql
select vault.create_secret('<the same CRON_SECRET>', 'weekly_report_secret');

select cron.schedule('weekly-report', '30 12-14 * * 0', $$
  select net.http_post(
    url := 'https://<your-project-ref>.supabase.co/functions/v1/weekly-report',
    headers := jsonb_build_object('x-cron-secret',
      (select decrypted_secret from vault.decrypted_secrets where name = 'weekly_report_secret')),
    timeout_milliseconds := 60000)
$$);
```

That's Sundays at 6 pm, 7 pm and 8 pm in India. The later runs only pick
up reports that failed earlier; nobody is emailed twice. Results are
in the function's **Logs**.

**Good to know**

- A child who forgets their password asks their parent, who sets a new
  one on their Settings page.
- Reports count practice from the day the child's account is made.
- Before inviting real families, check which children's privacy rules
  apply to you (for example India's DPDP Act, or COPPA in the US). They
  can ask for more proof of a parent's consent than a tick box.

## 12. Study time

Opening a unit starts **learning mode** (`learning-mode.js`), which times how
long the learner is actively studying. Run `supabase-schema-study-time.sql`
in the SQL Editor to save that time to accounts and show it on the
dashboard. Without it, learning mode still works, but the time is only shown
in the pop-up at the end.

## Suggest-a-word form (contribute.html)

1. In **SQL Editor**, paste in `supabase-schema-suggestions.sql` and
   click **Run**. This creates a `suggestions` table that anyone can
   submit to but nobody can read from the website.
2. Review what people send under **Table Editor → suggestions**. Set
   `status` to `accepted` or `rejected` as you go.

## Notes

- Never commit your **service role** key anywhere in this front-end
  code — only the **anon** key belongs in `auth.js`, `account-shared.js`
  and `contribute.js`.
- In **Authentication → URL Configuration → Redirect URLs**, make sure
  both `dashboard.html` and `index.html` are covered (add the full
  URLs for each, or a wildcard like `https://your-site.com/*`).
- If you rename or move `dashboard.html`, update `REDIRECT_AFTER_AUTH`
  in `auth.js` to match.
