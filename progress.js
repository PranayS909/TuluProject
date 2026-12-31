/* ===================================================================
   PROGRESS — saves finished units.
   Always remembers them on this device; if the learner is signed in,
   also calls the complete_unit() database function (see
   supabase-schema-progress.sql), which awards XP and updates the streak.
   Needs the Supabase script tag loaded before this file.
=================================================================== */
const TuluProgress = (() => {
  const SUPABASE_URL = "https://qgeejjbwhpfuhscidogc.supabase.co";
  const SUPABASE_ANON_KEY = "sb_publishable_e-HVubc_pv-VIK504oBDlA_cD_BaPm5";
  const LOCAL_KEY = 'tuluUnitsDone';

  let client = null;
  function getClient(){
    if (client) return client;
    if (!window.supabase || !window.supabase.createClient) return null;
    client = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
    return client;
  }

  function localDone(){
    try { return JSON.parse(localStorage.getItem(LOCAL_KEY) || '[]'); } catch (e){ return []; }
  }
  function rememberLocally(unitKey){
    const done = localDone();
    if (done.includes(unitKey)) return;
    done.push(unitKey);
    try { localStorage.setItem(LOCAL_KEY, JSON.stringify(done)); } catch (e){ /* private mode */ }
  }

  // Resolves to { saved:true, xp, total, streak, firstTime }
  //          or { saved:false, reason:'signed-out' | 'offline' | 'error' }
  async function completeUnit(unitKey){
    rememberLocally(unitKey);
    const c = getClient();
    if (!c) return { saved:false, reason:'offline' };
    try {
      const { data:{ session } } = await c.auth.getSession();
      if (!session) return { saved:false, reason:'signed-out' };
      const { data, error } = await c.rpc('complete_unit', { p_unit_key: unitKey });
      if (error) throw error;
      return {
        saved:true,
        xp: data && data.xp_awarded || 0,
        total: data && data.xp_total,
        streak: data && data.streak,
        firstTime: !!(data && data.first_time),
      };
    } catch (err){
      console.warn('Could not save progress:', err.message || err);
      return { saved:false, reason:'error' };
    }
  }

  // Notes that a child practised something today, for the weekly report
  // their parent gets. Does nothing for anyone but child accounts.
  // activity: a unit key, 'story-red' or 'story-bisu'.
  async function recordPractice(activity){
    const c = getClient();
    if (!c) return;
    try {
      const { data:{ session } } = await c.auth.getSession();
      if (!session || !(session.user.app_metadata || {}).is_child) return;
      const { error } = await c.rpc('record_practice', { p_activity: activity });
      if (error) throw error;
    } catch (err){
      console.warn('Could not record practice:', err.message || err);
    }
  }

  // Adds study time (seconds) to the learner's account, one total per day
  // (supabase-schema-study-time.sql). Time that couldn't be sent waits on
  // this device and goes with the next call. Nothing is kept for visitors.
  const PENDING_KEY = 'tuluStudyPending';
  function pendingFor(userId){
    try {
      const p = JSON.parse(localStorage.getItem(PENDING_KEY));
      return p && p.user === userId ? p.seconds : 0;
    } catch (e){ return 0; }
  }
  function setPending(user, seconds){
    try {
      if (seconds > 0) localStorage.setItem(PENDING_KEY, JSON.stringify({ user, seconds }));
      else localStorage.removeItem(PENDING_KEY);
    } catch (e){ /* private mode */ }
  }
  async function addStudyTime(seconds){
    const c = getClient();
    if (!c) return;
    let user = null, amount = 0;
    try {
      const { data:{ session } } = await c.auth.getSession();
      if (!session) return;
      user = session.user.id;
      amount = Math.min(3600, Math.round(pendingFor(user) + seconds));
      if (!amount) return;
      setPending(user, 0); // taken before sending, so it can't be sent twice
      const { error } = await c.rpc('add_study_time', { p_seconds: amount });
      if (error) throw error;
    } catch (err){
      if (user) setPending(user, Math.min(3600, pendingFor(user) + amount));
      console.warn('Could not save study time:', err.message || err);
    }
  }

  return { completeUnit, localDone, recordPractice, addStudyTime };
})();
