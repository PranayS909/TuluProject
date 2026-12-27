-- ===================================================================
-- Run this in Supabase (Dashboard -> SQL Editor -> New query -> Run),
-- after the other schema files.
--
-- Lets a signed-in learner delete their own account from the dashboard
-- ("Your account" -> "Delete account"). The browser can't delete users
-- itself, so this function does it with elevated rights, but only ever
-- for the person calling it (auth.uid()).
--
-- What gets removed:
--   auth.users row          -> the sign-in itself
--   public.profiles         -> deleted by its "on delete cascade"
--   public.enrollments      -> cascades from profiles
--   public.unit_completions -> cascades from profiles
-- Suggestions they sent stay in the course, but their name and the link
-- to their account are removed first, as the Privacy Policy promises.
-- ===================================================================

create or replace function public.delete_my_account()
returns void
language plpgsql
security definer set search_path = public, auth
as $$
declare
  v_user uuid := auth.uid();
begin
  if v_user is null then
    raise exception 'not signed in';
  end if;

  -- only if the suggestions table exists (supabase-schema-suggestions.sql)
  if to_regclass('public.suggestions') is not null then
    execute 'update public.suggestions set display_name = null, user_id = null where user_id = $1'
      using v_user;
  end if;

  delete from auth.users where id = v_user;
end;
$$;

revoke all on function public.delete_my_account() from public;
grant execute on function public.delete_my_account() to authenticated;
