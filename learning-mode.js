/* ===================================================================
   LEARNING MODE — opening a unit switches the page to a dark screen with
   no menu or footer (learning-mode.css), and a bar with a study timer and
   a Leave button. Leaving, by the button or any link, first shows a
   pop-up with how the session went.
   Listens to unit-engine.js: tulu:step, tulu:practised, tulu:score.
=================================================================== */
const LearningMode = (() => {
  const IDLE_AFTER = 3 * 60 * 1000; // the timer pauses after 3 quiet minutes
  const SAVE_EVERY = 30;            // seconds of study between saves
  const SESSION_KEY = 'tuluLearningSession';

  let session = null;    // { unit, seconds, steps:[…], scores:{ step:{score,total} }, startXP }
  let unsaved = 0;       // seconds not yet sent to the account
  let lastTick = 0, lastActive = 0;
  let bar, dialog, destination = null;

  /* ---------- starting ---------- */
  // Reloading the page (or "Play again") carries on the same session.
  function savedSession(){
    try {
      const reloaded = performance.getEntriesByType('navigation')[0]?.type === 'reload';
      const s = JSON.parse(sessionStorage.getItem(SESSION_KEY));
      return reloaded && s && s.unit === ENGINE.unit.key ? s : null;
    } catch (e){ return null; }
  }
  function keepSession(){
    try { sessionStorage.setItem(SESSION_KEY, JSON.stringify(session)); } catch (e){ /* private mode */ }
  }

  function start(){
    session = savedSession() || { unit:ENGINE.unit.key, seconds:0, steps:[], scores:{}, startXP:ENGINE.xp || 0 };
    document.documentElement.classList.add('is-learning');
    if (!bar) build();
    bar.hidden = false;
    lastTick = lastActive = Date.now();
    showTime();
  }

  function build(){
    bar = el('div', 'learn-bar', `
      <p class="learn-title"><span>Learning mode</span>${esc(ENGINE.unit.title)}</p>
      <p class="learn-time" title="Time spent studying"><span class="learn-dot" aria-hidden="true"></span><span class="learn-clock" role="timer" aria-label="Time spent studying">0:00</span><span class="learn-paused">Paused</span></p>
      <button type="button" class="btn btn-sm learn-leave">Leave</button>`);
    bar.setAttribute('role', 'region');
    bar.setAttribute('aria-label', 'Learning mode');
    document.body.prepend(bar);
    bar.querySelector('.learn-leave').addEventListener('click', () => askToLeave(null));

    dialog = el('dialog', 'learn-results');
    dialog.setAttribute('aria-labelledby', 'learnHeadline');
    document.body.append(dialog);
    // closed with "Keep learning" or the Escape key: carry on
    dialog.addEventListener('close', () => { lastTick = lastActive = Date.now(); });

    ['pointerdown', 'pointermove', 'keydown', 'scroll', 'touchstart'].forEach(type =>
      window.addEventListener(type, () => { lastActive = Date.now(); }, { passive:true, capture:true }));
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) save();
      else lastTick = lastActive = Date.now();
    });
    window.addEventListener('pagehide', save);
    setInterval(tick, 1000);
  }

  /* ---------- the timer: only time spent actually studying ---------- */
  function tick(){
    const now = Date.now();
    const passed = (now - lastTick) / 1000;
    lastTick = now;
    if (!session) return;
    const studying = !document.hidden && !dialog.open && now - lastActive < IDLE_AFTER;
    bar.classList.toggle('is-paused', !studying);
    if (!studying) return;
    const add = Math.min(passed, 2); // a long gap means the device was asleep
    session.seconds += add;
    unsaved += add;
    showTime();
    keepSession();
    if (unsaved >= SAVE_EVERY) save();
  }
  function showTime(){
    const s = Math.floor(session.seconds);
    const h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60;
    bar.querySelector('.learn-clock').textContent =
      `${h ? `${h}:${String(m).padStart(2, '0')}` : m}:${String(s % 60).padStart(2, '0')}`;
  }
  function save(){
    const whole = Math.floor(unsaved);
    if (!whole || typeof TuluProgress === 'undefined') return Promise.resolve();
    unsaved -= whole;
    return TuluProgress.addStudyTime(whole);
  }

  /* ---------- leaving ---------- */
  const spoken = (seconds) => {
    const s = Math.round(seconds);
    if (s < 60) return `${s} sec`;
    const m = Math.floor(s / 60), h = Math.floor(m / 60);
    return h ? `${h} hr ${m % 60} min` : `${m} min`;
  };

  function headline(steps, percent){
    if (!steps) return ['See you soon.', 'You didn’t finish an exercise this time. Your place is saved.'];
    if (percent === null) return ['Good session.', 'You’re building up your Tulu, step by step.'];
    if (percent >= 90) return ['Excellent work!', 'You know these words very well.'];
    if (percent >= 70) return ['Great work!', 'Most of it is sticking. Keep going.'];
    if (percent >= 50) return ['Good practice.', 'You’re getting there. Another round will help.'];
    return ['A good start.', 'These words are new, so take your time and try them again.'];
  }

  function askToLeave(href){
    const signedIn = typeof TuluAccountNav !== 'undefined' && TuluAccountNav.isSignedIn();
    destination = href || (signedIn ? 'dashboard.html' : 'index.html#course');

    const steps = session.steps.length;
    const scores = Object.entries(session.scores);
    const right = scores.reduce((n, [, r]) => n + r.score, 0);
    const asked = scores.reduce((n, [, r]) => n + r.total, 0);
    const percent = asked ? Math.round((right / asked) * 100) : null;
    const xp = Math.max(0, (ENGINE.xp || 0) - session.startXP);
    const [title, line] = headline(steps, percent);

    // the exercise that went worst, if any went badly
    const weakest = scores.filter(([, r]) => r.total && r.score / r.total < 0.7)
      .sort(([, a], [, b]) => a.score / a.total - b.score / b.total)[0];
    const notes = [];
    if (weakest) notes.push(`Worth another look: <strong>${esc(ENGINE.unit.steps[weakest[0]].title)}</strong>`);
    if (xp && !ENGINE.completed) notes.push(signedIn
      ? 'Finish the unit to add this XP to your account.'
      : 'Sign in and finish the unit to keep your XP.');

    const stat = (value, label) => `<div><dd>${value}</dd><dt>${label}</dt></div>`;
    dialog.innerHTML = `
      <p class="eyebrow">${esc(ENGINE.unit.title)}</p>
      <h2 class="serif" id="learnHeadline">${title}</h2>
      <p class="learn-line">${line}</p>
      <dl class="learn-stats">
        ${stat(spoken(session.seconds), 'studied')}
        ${stat(steps, steps === 1 ? 'step done' : 'steps done')}
        ${percent === null ? '' : stat(`${percent}%`, `${right} of ${asked} answers right`)}
        ${xp ? stat(`+${xp}`, 'XP') : ''}
      </dl>
      ${notes.map(n => `<p class="learn-note">${n}</p>`).join('')}
      <div class="learn-actions">
        <button type="button" class="btn btn-lg" data-act="stay">Keep learning</button>
        <button type="button" class="btn btn-dark btn-lg" data-act="go">${href ? 'Continue' : signedIn ? 'Back to dashboard' : 'Back to the course'}</button>
      </div>`;
    dialog.querySelector('[data-act="stay"]').addEventListener('click', () => dialog.close());
    dialog.querySelector('[data-act="go"]').addEventListener('click', leave);
    dialog.showModal();
    dialog.querySelector('[data-act="go"]').focus();
  }

  async function leave(e){
    e.currentTarget.disabled = true;
    // give the last save a moment, but never hold the learner up
    await Promise.race([save(), new Promise(r => setTimeout(r, 1500))]);
    session = null;
    try { sessionStorage.removeItem(SESSION_KEY); } catch (err){ /* ignore */ }
    location.href = destination;
  }

  // Any ordinary link out of the unit shows the results first.
  document.addEventListener('click', (e) => {
    const link = e.target.closest && e.target.closest('a[href]');
    if (!session || !link || e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    if (link.target === '_blank' || link.closest('.learn-results')) return;
    if (link.pathname === location.pathname && link.origin === location.origin) return;
    e.preventDefault();
    askToLeave(link.href);
  });

  /* ---------- what the unit tells us ---------- */
  document.addEventListener('tulu:step', ({ detail }) => {
    if (session) return;
    // reopening a finished unit shows its last screen: no session until
    // they pick an exercise
    if (detail.step < detail.total) start();
    else document.documentElement.classList.remove('is-learning');
  });
  document.addEventListener('tulu:practised', ({ detail }) => {
    if (session && !session.steps.includes(detail.step)){ session.steps.push(detail.step); keepSession(); }
  });
  document.addEventListener('tulu:score', ({ detail }) => {
    if (session){ session.scores[detail.step] = { score:detail.score, total:detail.total }; keepSession(); }
  });
})();
