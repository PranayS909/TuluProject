/* ===================================================================
   ACCOUNT SHARED — used by dashboard.html and settings.html: the
   Supabase connection, the session check, the unit list and helpers.
=================================================================== */
const SUPABASE_URL = "https://qgeejjbwhpfuhscidogc.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_e-HVubc_pv-VIK504oBDlA_cD_BaPm5";

const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Mirrors the units on the homepage course list (script.js ROADMAP_UNITS).
const COURSES = [
  { key: "unit-1", name: "Unit 1", title: "First Words",       href: "unit1.html" },
  { key: "unit-2", name: "Unit 2", title: "Me, You and My Family", href: "unit2.html" },
  { key: "unit-questions", name: "Unit 3", title: "Asking Questions", href: "unit3.html" },
  { key: "unit-body", name: "Unit 4", title: "My Body and Colours", href: "unit4.html" },
  { key: "unit-market", name: "Unit 5", title: "At the Market", href: "unit5.html" },
  { key: "unit-home", name: "Unit 6", title: "Home and Kitchen", href: "unit6.html" },
  { key: "unit-verbs", name: "Unit 7", title: "Actions and Tenses", href: "unit7.html" },
  // Units 8 to 10 were Units 3 to 5, so they keep their old progress keys.
  { key: "unit-3", name: "Unit 8", title: "Reading Tulu",      href: "unit8.html" },
  { key: "unit-5", name: "Unit 9", title: "Out and About",     href: "unit9.html" },
  { key: "unit-4", name: "Unit 10", title: "Culture and Celebrations", href: "unit10.html" },
];

// The signed-in user. Sends anyone else to the sign-in page and returns null.
async function requireSession() {
  // Keep the nav's profile badge in step with the session (see account-nav.js).
  // After a Google sign-in, Supabase saves the session only once this page
  // has loaded, so the nav needs telling.
  const refreshNav = () => { if (typeof TuluAccountNav !== "undefined") TuluAccountNav.refresh(); };
  supabaseClient.auth.onAuthStateChange(refreshNav);

  const { data: { session } } = await supabaseClient.auth.getSession();
  refreshNav();
  // If the session turned out to be dead, stop index.html sending them
  // straight back here (account-nav.js reads this).
  try {
    if (session) sessionStorage.removeItem("tuluStayOnHomepage");
    else sessionStorage.setItem("tuluStayOnHomepage", "1");
  } catch (e) { /* storage blocked */ }
  if (!session) {
    window.location.href = "register.html";
    return null;
  }
  startFreshForNewLearner(session.user);
  return session.user;
}

// The profile row, or a stand-in if the database trigger hasn't made it yet.
async function loadProfile(user) {
  return (await fetchProfile(user.id)) || {
    id: user.id,
    email: user.email,
    full_name: user.user_metadata?.full_name || user.user_metadata?.name || null,
    xp: 0,
    streak: 0,
  };
}

async function fetchProfile(userId) {
  const { data, error } = await supabaseClient
    .from("profiles")
    .select("full_name, email, xp, streak")
    .eq("id", userId)
    .single();

  if (error) {
    console.warn("Could not load profile:", error.message);
    return null;
  }
  return data;
}

// These pages are hidden while they load, so the browser can't jump to
// a link like #stories by itself.
function jumpToHash() {
  const target = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
  if (target) target.scrollIntoView();
}

function setMsg(el, text, type) {
  el.textContent = text;
  el.className = "auth-msg " + (type === "error" ? "is-error" : type === "success" ? "is-success" : "");
}

// Removes saved progress and the sign-in token from this browser.
function clearLocalAccountData() {
  clearLocalProgress();
  try {
    Object.keys(localStorage).forEach((key) => {
      if (/^sb-.*-auth-token/.test(key)) localStorage.removeItem(key);
    });
  } catch (e) { /* storage blocked: nothing to clear */ }
}

// Lessons remember finished steps on the device. When a different person
// signs in (a brother or sister, say), forget them, so everyone starts
// from their own place and gets credit for their own work. A child's
// first sign-in always starts fresh.
function startFreshForNewLearner(user) {
  try {
    const last = localStorage.getItem("tuluDeviceUser");
    const isChild = !!(user.app_metadata && user.app_metadata.is_child);
    if (last !== user.id && (last || isChild)) clearLocalProgress();
    localStorage.setItem("tuluDeviceUser", user.id);
  } catch (e) { /* storage blocked: nothing was remembered */ }
}

function clearLocalProgress() {
  try {
    const keep = new Set([/* display settings */ "tuluScript", "tuluAudioRate"]);
    Object.keys(localStorage).forEach((key) => {
      if (key.startsWith("tulu") && !keep.has(key)) localStorage.removeItem(key);
    });
  } catch (e) { /* storage blocked: nothing to clear */ }
}
