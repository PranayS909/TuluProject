-- ===================================================================
-- Study time. Run this in Supabase (Dashboard -> SQL Editor -> New
-- query -> Run) after supabase-schema.sql. Safe to run again.
--
-- Keeps how many seconds each learner studied per day (India time).
-- Learners can read their own rows; only add_study_time() writes them.
-- ===================================================================
create table if not exists public.study_time (
  user_id uuid not null references public.profiles (id) on delete cascade,
  day date not null,
  seconds integer not null default 0,
  primary key (user_id, day)
);

alter table public.study_time enable row level security;
drop policy if exists "Study time is viewable by owner" on public.study_time;
create policy "Study time is viewable by owner"
  on public.study_time for select using (auth.uid() = user_id);
revoke all on public.study_time from anon, authenticated;
grant select on public.study_time to authenticated;

-- Called by learning mode about twice a minute (progress.js). At most an
-- hour per call and 24 hours per day.
create or replace function public.add_study_time(p_seconds integer)
returns void
language plpgsql security definer set search_path = public
as $$
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  if p_seconds is null or p_seconds <= 0 then return; end if;
  insert into public.study_time (user_id, day, seconds)
  values (auth.uid(), (now() at time zone 'Asia/Kolkata')::date, least(p_seconds, 3600))
  on conflict (user_id, day) do update
    set seconds = least(study_time.seconds + excluded.seconds, 86400);
end;
$$;

revoke all on function public.add_study_time(integer) from public, anon;
grant execute on function public.add_study_time(integer) to authenticated;
