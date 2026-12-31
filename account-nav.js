/* ===================================================================
   ACCOUNT NAV — when the learner is signed in, swap the nav's
   "Sign in" links for a profile badge (their initial) that opens their
   settings, and make the dashboard their home page; when they sign out,
   put everything back.

   Reads the session Supabase already keeps in this browser, so pages
   don't need to load the whole Supabase library just for the nav. The
   dashboard itself still checks the session properly and sends anyone
   whose sign-in has lapsed back to register.html.

   It re-checks whenever the answer can change without a fresh page
   load: when a page is restored by the Back button, when the tab comes
   back into view, when another tab signs in or out, and when a page
   that does use Supabase (dashboard.js, auth.js) calls
   TuluAccountNav.refresh() after confirming the session.
=================================================================== */
const TuluAccountNav = (function(){
  const SUPABASE_URL = "https://qgeejjbwhpfuhscidogc.supabase.co";
  const STORAGE_KEY = `sb-${new URL(SUPABASE_URL).hostname.split('.')[0]}-auth-token`;

  // The "Sign in" links that each badge replaced, so they can be put back.
  const swapped = new Map(); // badge -> original link

  // The signed-in user, or null.
  function signedInUser(){
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const session = JSON.parse(raw);
      const user = session.user || (session.currentSession && session.currentSession.user);
      if (user) return user;
      // newer Supabase versions keep the user in a separate entry
      const extra = localStorage.getItem(`${STORAGE_KEY}-user`);
      return extra ? (JSON.parse(extra).user || JSON.parse(extra)) : null;
    } catch (e){
      return null; // storage blocked or unreadable: treat as signed out
    }
  }

  function showBadges(user){
    const meta = user.user_metadata || {};
    const name = meta.full_name || meta.name || (user.email || '').split('@')[0] || 'You';
    const initial = name.trim().charAt(0).toUpperCase() || 'Y';

    // update badges already shown (the name may have changed)
    swapped.forEach((_, badge) => { badge.textContent = initial; badge.title = `${name}: settings`; });

    document.querySelectorAll('.nav-signin').forEach(link => {
      const badge = document.createElement('a');
      badge.href = 'settings.html';
      badge.className = 'nav-profile';
      badge.title = `${name}: settings`;
      badge.setAttribute('aria-label', `Settings (signed in as ${name})`);
      badge.textContent = initial;
      if (/settings\.html$/.test(location.pathname)) badge.setAttribute('aria-current', 'page');
      link.replaceWith(badge);
      swapped.set(badge, link);
    });
    // the copy of "Sign in" inside the mobile menu
    document.querySelectorAll('.nav-links-extra[data-account]').forEach(a => { a.href = 'settings.html'; a.textContent = 'Settings'; });
    document.querySelectorAll('.nav-links-extra[href="register.html"]').forEach(a => {
      a.dataset.account = '';
      a.href = 'settings.html';
      a.textContent = 'Settings';
    });
  }

  function showSignIn(){
    swapped.forEach((link, badge) => { if (badge.isConnected) badge.replaceWith(link); });
    swapped.clear();
    document.querySelectorAll('.nav-links-extra[data-account]').forEach(a => {
      a.href = 'register.html';
      a.textContent = 'Sign in';
      delete a.dataset.account;
    });
  }

  // The nav's main button: "Start learning", or "Dashboard" once signed in.
  function setMainButton(signedIn){
    document.querySelectorAll('.nav-actions > .btn').forEach(btn => {
      if (!btn.dataset.label){ btn.dataset.label = btn.textContent; btn.dataset.href = btn.getAttribute('href'); }
      btn.textContent = signedIn ? 'Dashboard' : btn.dataset.label;
      btn.setAttribute('href', signedIn ? 'dashboard.html' : btn.dataset.href);
      btn.hidden = signedIn && onDashboard;
    });
  }

  /* ----- index.html is only for visitors ----- */
  const onDashboard = /\/dashboard(\.html)?$/.test(location.pathname);
  const isHomepage = (path) => /\/(index(\.html)?)?$/.test(path);

  // Where each part of the homepage lives for signed-in learners.
  const PLACES = {
    '#course':'dashboard.html#course', '#roadmap':'dashboard.html#course',
    '#stories':'dashboard.html#stories', '#leaderboard':'dashboard.html#leaderboard',
    '#language':'language.html', '#history':'language.html', '#first-word':'language.html',
    '#land':'land.html', '#culture':'culture.html', '#tools':'tools.html', '#faq':'faq.html',
  };
  const placeFor = (hash) => PLACES[hash] || 'dashboard.html';

  // account-shared.js sets this flag when the saved session turned out to
  // be dead, so the learner isn't bounced between pages.
  function isSignedIn(){
    try { if (sessionStorage.getItem('tuluStayOnHomepage') === '1') return false; } catch (e){ /* storage blocked */ }
    return !!signedInUser();
  }

  function leaveHomepage(){
    if (isHomepage(location.pathname) && isSignedIn()) location.replace(placeFor(location.hash));
  }
  leaveHomepage();

  // Send links to the homepage straight to the right page.
  function skipHomepage(e){
    const link = e.target.closest && e.target.closest('a[href]');
    if (link && link.origin === location.origin && isHomepage(link.pathname) && isSignedIn()) link.href = placeFor(link.hash);
  }
  document.addEventListener('pointerdown', skipHomepage, true); // before a new-tab click
  document.addEventListener('click', skipHomepage, true);

  // Signed-in learners also get a "Land" link in the nav.
  function setLandLink(signedIn){
    const nav = document.getElementById('navLinks');
    if (!nav) return;
    const existing = nav.querySelector('[data-land]');
    if (!signedIn){ if (existing) existing.remove(); return; }
    if (existing) return;
    const language = Array.from(nav.querySelectorAll('a')).find(a => a.hash === '#language');
    if (!language) return;
    const link = document.createElement('a');
    link.href = 'land.html';
    link.textContent = 'Land';
    link.dataset.land = '';
    language.after(link);
  }

  function refresh(){
    leaveHomepage();
    const user = signedInUser();
    setMainButton(!!user);
    setLandLink(!!user);
    if (user) showBadges(user);
    else showSignIn();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', refresh);
  else refresh();
  // page restored from the Back/Forward cache: it may show an old state
  window.addEventListener('pageshow', refresh);
  // back to this tab after signing in or out elsewhere
  document.addEventListener('visibilitychange', () => { if (!document.hidden) refresh(); });
  // another tab changed the session
  window.addEventListener('storage', (e) => { if (!e.key || e.key.startsWith(STORAGE_KEY)) refresh(); });

  return { refresh, isSignedIn };
})();
