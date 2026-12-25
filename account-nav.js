/* ===================================================================
   ACCOUNT NAV — when the learner is signed in, swap the nav's
   "Sign in" links for a profile badge (their initial) that opens the
   dashboard; when they sign out, put "Sign in" back.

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
    swapped.forEach((_, badge) => { badge.textContent = initial; badge.title = `${name}: your dashboard`; });

    document.querySelectorAll('.nav-signin').forEach(link => {
      const badge = document.createElement('a');
      badge.href = 'dashboard.html';
      badge.className = 'nav-profile';
      badge.title = `${name}: your dashboard`;
      badge.setAttribute('aria-label', `Your dashboard (signed in as ${name})`);
      badge.textContent = initial;
      if (/dashboard\.html$/.test(location.pathname)) badge.setAttribute('aria-current', 'page');
      link.replaceWith(badge);
      swapped.set(badge, link);
    });
    // the copy of "Sign in" inside the mobile menu
    document.querySelectorAll('.nav-links-extra[data-account]').forEach(a => { a.href = 'dashboard.html'; a.textContent = 'Your dashboard'; });
    document.querySelectorAll('.nav-links-extra[href="register.html"]').forEach(a => {
      a.dataset.account = '';
      a.href = 'dashboard.html';
      a.textContent = 'Your dashboard';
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

  function refresh(){
    const user = signedInUser();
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

  return { refresh };
})();
