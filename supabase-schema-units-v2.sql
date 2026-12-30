-- ===================================================================
-- Ten-unit course (run once in the Supabase SQL editor).
--
-- Adds the new units to complete_unit():
--   unit-questions  Unit 3: Asking Questions     100 XP
--   unit-body       Unit 4: My Body and Colours  120 XP
--   unit-market     Unit 5: At the Market        150 XP
--   unit-home       Unit 6: Home and Kitchen     150 XP
--   unit-verbs      Unit 7: Actions and Tenses   150 XP
-- The old Units 3, 4 and 5 are now Units 8, 10 and 9. They keep their
-- keys (unit-3, unit-4, unit-5), so nobody's progress or XP changes.
--
-- This is the same function as in supabase-schema-progress.sql; running
-- it again is safe.
-- ===================================================================

create or replace function public.complete_unit(p_unit_key text)
returns json
language plpgsql
security definer set search_path = public
as $$
declare
  v_user    uuid := auth.uid();
  v_today   date := (now() at time zone 'Asia/Kolkata')::date;
  v_xp      integer;
  v_first   boolean;
  v_profile public.profiles;
begin
  if v_user is null then
    raise exception 'not signed in';
  end if;

  v_xp := case p_unit_key
    when 'unit-1' then 100
    when 'unit-2' then 100
    when 'unit-questions' then 100  -- Unit 3: Asking Questions
    when 'unit-body'      then 120  -- Unit 4: My Body and Colours
    when 'unit-market'    then 150  -- Unit 5: At the Market
    when 'unit-home'      then 150  -- Unit 6: Home and Kitchen
    when 'unit-verbs'     then 150  -- Unit 7: Actions and Tenses
    -- Units 8 to 10 keep the keys they had as Units 3 to 5.
    when 'unit-3' then 120
    when 'unit-4' then 120
    when 'unit-5' then 150
    else null
  end;
  if v_xp is null then
    raise exception 'unknown unit %', p_unit_key;
  end if;

  insert into public.unit_completions (user_id, unit_key)
  values (v_user, p_unit_key)
  on conflict do nothing;
  v_first := found;  -- true only the first time this unit is finished

  update public.profiles set
    xp = xp + case when v_first then v_xp else 0 end,
    streak = case
      when last_active_on = v_today     then streak      -- already counted today
      when last_active_on = v_today - 1 then streak + 1  -- kept the streak going
      else 1                                           -- first day, or streak broken
    end,
    last_active_on = v_today
  where id = v_user
  returning * into v_profile;

  insert into public.enrollments (user_id, unit_key, status)
  values (v_user, p_unit_key, 'complete')
  on conflict (user_id, unit_key) do update set status = 'complete';

  return json_build_object(
    'xp_awarded', case when v_first then v_xp else 0 end,
    'xp_total',   v_profile.xp,
    'streak',     v_profile.streak,
    'first_time', v_first
  );
end;
$$;

revoke all on function public.complete_unit(text) from public;
grant execute on function public.complete_unit(text) to authenticated;
