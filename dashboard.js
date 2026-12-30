/* ===================================================================
   LEARNING DASHBOARD
   Requires a logged-in Supabase session. Reads streak/xp from the
   `profiles` row created automatically on sign-up (see
   supabase-schema.sql) and unit status from `enrollments`, which
   complete_unit() marks 'complete' (see supabase-schema-progress.sql).
   Badges are derived client-side from xp/streak thresholds.
=================================================================== */
const SUPABASE_URL = "https://qgeejjbwhpfuhscidogc.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_e-HVubc_pv-VIK504oBDlA_cD_BaPm5";

const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

const XP_PER_LEVEL = 500;

const BADGES = [
  { key: "welcome",   name: "Welcome Aboard",  desc: "Created your account",    test: () => true },
  { key: "started",   name: "Getting Started", desc: "Earn 50 XP",              test: (p) => p.xp >= 50 },
  { key: "onfire",    name: "On a Roll",       desc: "3-day streak",            test: (p) => p.streak >= 3 },
  { key: "week",      name: "Week Warrior",    desc: "7-day streak",            test: (p) => p.streak >= 7 },
  { key: "xphunter",  name: "XP Hunter",       desc: "Reach Level 2 (500 XP)",  test: (p) => p.xp >= 500 },
  { key: "dedicated", name: "Dedicated",       desc: "30-day streak",           test: (p) => p.streak >= 30 },
  { key: "scholar",   name: "Coastal Scholar", desc: "Reach 2,000 XP",          test: (p) => p.xp >= 2000 },
];

const DAY_LABELS = ["S", "M", "T", "W", "T", "F", "S"];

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

// Stories come from STORIES in stories-list.js (shared with the homepage).

document.addEventListener("DOMContentLoaded", init);

async function init() {
  document.getElementById("logoutBtn").addEventListener("click", logout);

  // Keep the nav's profile badge in step with the session (see account-nav.js).
  // After a Google sign-in, Supabase saves the session only once this page
  // has loaded, so the nav needs telling.
  const refreshNav = () => { if (typeof TuluAccountNav !== "undefined") TuluAccountNav.refresh(); };
  supabaseClient.auth.onAuthStateChange(refreshNav);

  const { data: { session } } = await supabaseClient.auth.getSession();
  refreshNav();
  if (!session) {
    window.location.href = "register.html";
    return;
  }

  const user = session.user;

  let profile = await fetchProfile(user.id);

  // Fallback in case the DB trigger hasn't run yet / profile is missing.
  if (!profile) {
    profile = {
      id: user.id,
      email: user.email,
      full_name: user.user_metadata?.full_name || user.user_metadata?.name || null,
      xp: 0,
      streak: 0,
    };
  }

  const enrollments = await fetchEnrollments(user.id);

  render(user, profile, enrollments);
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

// Map of unit_key → 'in_progress' | 'complete'
async function fetchEnrollments(userId) {
  const { data, error } = await supabaseClient
    .from("enrollments")
    .select("unit_key, status")
    .eq("user_id", userId);

  if (error) {
    console.warn("Could not load enrollments:", error.message);
    return new Map();
  }
  return new Map(data.map((row) => [row.unit_key, row.status]));
}

function render(user, profile, enrollments) {
  const name = profile.full_name || profile.email?.split("@")[0] || "there";
  const xp = profile.xp || 0;
  const streak = profile.streak || 0;

  document.getElementById("dashAvatar").textContent = name.charAt(0).toUpperCase();
  document.getElementById("dashHello").textContent = `Welcome back, ${name}.`;

  document.getElementById("statStreak").textContent = streak;
  document.getElementById("statXp").textContent = xp.toLocaleString();

  const level = Math.floor(xp / XP_PER_LEVEL) + 1;
  const xpIntoLevel = xp % XP_PER_LEVEL;
  const pct = Math.round((xpIntoLevel / XP_PER_LEVEL) * 100);

  document.getElementById("statLevel").textContent = level;
  document.getElementById("levelNow").textContent = level;
  document.getElementById("levelXpLabel").textContent = `${xpIntoLevel} / ${XP_PER_LEVEL} XP`;
  document.getElementById("levelHint").textContent =
    `Earn ${XP_PER_LEVEL - xpIntoLevel} more XP to reach Level ${level + 1}.`;

  renderWeek(streak);
  renderBadges(profile);
  renderCourses(user.id, enrollments);
  renderStories();
  renderAccount(user, profile);

  document.getElementById("dashLoading").hidden = true;
  document.getElementById("dashContent").hidden = false;
  // the page was hidden while loading, so jump to #stories (from the nav) now
  if (location.hash === "#stories") document.getElementById("stories").scrollIntoView();
  requestAnimationFrame(() => { document.getElementById("levelFill").style.width = pct + "%"; });
}

// Heuristic weekly view: marks the last `streak` days (capped at 7,
// ending today) as complete. Swap this for a real per-day activity
// log once lesson completion is tracked day by day.
function renderWeek(streak) {
  const week = document.getElementById("dashWeek");
  week.innerHTML = "";
  const today = new Date().getDay(); // 0 = Sunday

  for (let i = 6; i >= 0; i--) {
    const dayIndex = (today - i + 7) % 7;
    const isToday = i === 0;
    const isDone = i < Math.min(streak, 7);

    const cell = document.createElement("div");
    cell.className = "dash-day";
    cell.innerHTML = `
      <span class="dash-day-label">${DAY_LABELS[dayIndex]}</span>
      <span class="dash-day-dot ${isDone ? "is-done" : ""} ${isToday ? "is-today" : ""}"></span>
    `;
    week.appendChild(cell);
  }

  document.getElementById("weekStreakLabel").textContent =
    `${streak} day${streak === 1 ? "" : "s"} streak`;
}

function renderBadges(profile) {
  const wrap = document.getElementById("dashBadges");
  wrap.innerHTML = "";
  let earnedCount = 0;

  BADGES.forEach((badge) => {
    const earned = badge.test(profile);
    if (earned) earnedCount++;

    const el = document.createElement("div");
    el.className = `dash-badge ${earned ? "is-earned" : "is-locked"}`;
    el.innerHTML = `
      <span class="dash-badge-icon" aria-hidden="true"></span>
      <span class="dash-badge-name">${badge.name}</span>
      <span class="dash-badge-desc">${earned ? badge.desc : `Not yet: ${badge.desc.toLowerCase()}`}</span>
    `;
    wrap.appendChild(el);
  });

  document.getElementById("badgeCount").textContent = `${earnedCount} / ${BADGES.length} earned`;
}

function renderCourses(userId, enrollments) {
  const wrap = document.getElementById("dashCourses");
  wrap.innerHTML = "";

  COURSES.forEach((course) => {
    const status = enrollments.get(course.key);

    const row = document.createElement("div");
    row.className = `dash-course${status === "complete" ? " is-complete" : ""}`;
    row.innerHTML = `
      <span class="dash-course-icon" aria-hidden="true">${course.name.replace("Unit ", "").padStart(2, "0")}</span>
      <span class="dash-course-body">
        <span class="dash-course-name">${course.name}${status === "complete" ? " · complete" : ""}</span>
        <span class="dash-course-title">${course.title}</span>
      </span>
    `;

    const btn = document.createElement("button");
    btn.type = "button";

    if (status === "complete") {
      btn.className = "dash-course-btn is-review";
      btn.textContent = "Review";
      btn.addEventListener("click", () => { window.location.href = course.href; });
    } else if (status) {
      btn.className = "dash-course-btn is-continue";
      btn.textContent = "Continue →";
      btn.addEventListener("click", () => { window.location.href = course.href; });
    } else {
      btn.className = "dash-course-btn is-add";
      btn.textContent = "Start";
      btn.addEventListener("click", () => enrollInCourse(userId, course, btn));
    }

    row.appendChild(btn);
    wrap.appendChild(row);
  });

  document.getElementById("courseCount").textContent =
    `${[...enrollments.values()].filter((s) => s === "complete").length} / ${COURSES.length} complete`;

  // "Continue learning" goes to the first unit not yet complete.
  const next = COURSES.find((c) => enrollments.get(c.key) !== "complete");
  const cta = document.getElementById("dashCta");
  if (cta) {
    cta.href = next ? next.href : COURSES[0].href;
    cta.firstChild.textContent = next ? `Continue: ${next.name} ` : "Review the course ";
  }
}

async function enrollInCourse(userId, course, btn) {
  btn.disabled = true;
  btn.textContent = "Starting…";

  const { error } = await supabaseClient
    .from("enrollments")
    .upsert({ user_id: userId, unit_key: course.key }, { onConflict: "user_id,unit_key" });

  if (error) {
    console.warn("Could not start unit:", error.message);
    btn.disabled = false;
    btn.textContent = "Start";
    return;
  }

  window.location.href = course.href;
}

/* ---------------------------------------------------------------
   STORIES — progress comes from each story's own page, saved on
   this device (stories don't award XP, so nothing is on the server)
--------------------------------------------------------------- */
function renderStories() {
  const wrap = document.getElementById("dashStories");
  wrap.innerHTML = "";
  let started = 0;

  STORIES.forEach((story) => {
    const reached = storyProgress(story); // stories-list.js
    if (reached) started++;

    const row = document.createElement("a");
    row.className = "dash-story";
    row.href = story.href;
    row.innerHTML = `
      <img class="dash-story-img" src="${story.image}" alt="" loading="lazy">
      <span class="dash-story-body">
        <span class="dash-story-title">${story.title}</span>
        <span class="dash-story-desc">${story.desc}</span>
        <span class="dash-story-progress">
          <span class="dash-story-bar" aria-hidden="true"><span style="width:${(reached / story.levels) * 100}%"></span></span>
          ${reached ? `Level ${reached} of ${story.levels} unlocked` : `${story.levels} levels`}
        </span>
      </span>
      <span class="dash-course-btn ${reached ? "is-continue" : "is-add"}">${reached ? "Continue →" : "Start"}</span>
    `;
    wrap.appendChild(row);
  });

  document.getElementById("storyCount").textContent = `${started} / ${STORIES.length} started`;
}

/* ---------------------------------------------------------------
   ACCOUNT SETTINGS — edit name, change password, delete account
--------------------------------------------------------------- */
function setMsg(el, text, type) {
  el.textContent = text;
  el.className = "auth-msg " + (type === "error" ? "is-error" : type === "success" ? "is-success" : "");
}

function renderAccount(user, profile) {
  document.getElementById("acctEmail").textContent = user.email || profile.email || "";

  // Google-only accounts have no password yet; they can still set one.
  const providers = (user.app_metadata && user.app_metadata.providers) || [];
  if (!providers.includes("email")) {
    document.getElementById("passwordHint").textContent =
      "You sign in with Google. You can also set a password, to sign in with your email instead.";
  }

  // --- edit name ---
  const nameForm = document.getElementById("nameForm");
  const nameInput = document.getElementById("nameInput");
  const nameSave = document.getElementById("nameSave");
  const nameMsg = document.getElementById("nameMsg");
  nameInput.value = profile.full_name || "";

  nameForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = nameInput.value.trim();
    if (!name) { setMsg(nameMsg, "Please enter a name.", "error"); return; }
    nameSave.disabled = true;
    setMsg(nameMsg, "Saving…");

    // the profile row (what the dashboard shows) …
    const { error } = await supabaseClient.from("profiles").update({ full_name: name }).eq("id", user.id);
    // … and the sign-in record, which the nav's profile badge reads
    const { error: metaError } = await supabaseClient.auth.updateUser({ data: { full_name: name } });
    nameSave.disabled = false;

    if (error || metaError) {
      setMsg(nameMsg, (error || metaError).message, "error");
      return;
    }
    document.getElementById("dashHello").textContent = `Welcome back, ${name}.`;
    document.getElementById("dashAvatar").textContent = name.charAt(0).toUpperCase();
    if (typeof TuluAccountNav !== "undefined") TuluAccountNav.refresh();
    setMsg(nameMsg, "Saved.", "success");
  });

  // --- delete account ---
  const deleteForm = document.getElementById("deleteForm");
  const deleteConfirm = document.getElementById("deleteConfirm");
  const deleteBtn = document.getElementById("deleteBtn");
  const deleteMsg = document.getElementById("deleteMsg");

  deleteConfirm.addEventListener("input", () => {
    deleteBtn.disabled = deleteConfirm.value.trim().toUpperCase() !== "DELETE";
  });

  deleteForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (deleteBtn.disabled) return;
    deleteBtn.disabled = true;
    deleteConfirm.disabled = true;
    setMsg(deleteMsg, "Deleting your account…");

    // delete_my_account() is defined in supabase-schema-account.sql
    const { error } = await supabaseClient.rpc("delete_my_account");
    if (error) {
      console.warn("Could not delete account:", error.message);
      setMsg(deleteMsg, "Sorry, we couldn't delete your account just now. Please try again, or contact us.", "error");
      deleteConfirm.disabled = false;
      deleteBtn.disabled = false;
      return;
    }

    // The account is gone: sign out (the server may already have ended the
    // session) and forget this device's progress and sign-in.
    await supabaseClient.auth.signOut().catch(() => {});
    clearLocalAccountData();
    if (typeof TuluAccountNav !== "undefined") TuluAccountNav.refresh();
    setMsg(deleteMsg, "Your account has been deleted. Taking you to the homepage…", "success");
    setTimeout(() => { window.location.href = "index.html"; }, 1800);
  });
}

// Removes saved progress and the sign-in token from this browser. Display
// settings (script choice, slow audio) are kept.
function clearLocalAccountData() {
  try {
    const keep = new Set(["tuluScript", "tuluAudioRate"]);
    Object.keys(localStorage).forEach((key) => {
      if ((key.startsWith("tulu") && !keep.has(key)) || /^sb-.*-auth-token/.test(key)) localStorage.removeItem(key);
    });
  } catch (e) { /* storage blocked: nothing to clear */ }
}

async function logout() {
  await supabaseClient.auth.signOut();
  if (typeof TuluAccountNav !== "undefined") TuluAccountNav.refresh();
  window.location.href = "index.html";
}
