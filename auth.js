/* ===================================================================
   SUPABASE AUTH
   Fill in your project's URL + anon key below (Supabase dashboard ->
   Project Settings -> API). The anon key is safe to expose in
   client-side code — it only works within the Row Level Security
   rules you define. See SETUP.md for full project setup steps.
=================================================================== */
const SUPABASE_URL = "https://qgeejjbwhpfuhscidogc.supabase.co"; // e.g. https://abcdefgh.supabase.co
const SUPABASE_ANON_KEY = "sb_publishable_e-HVubc_pv-VIK504oBDlA_cD_BaPm5";

const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Swap the nav's "Sign in" for the profile badge as soon as a sign-in
// succeeds (see account-nav.js), rather than on the next page load.
supabaseClient.auth.onAuthStateChange(() => {
  if (typeof TuluAccountNav !== "undefined") TuluAccountNav.refresh();
});

// Where to send users after a successful login/signup.
const REDIRECT_AFTER_AUTH = new URL("dashboard.html", window.location.href).toString();
// Where the "reset your password" email link lands. This URL must be in
// Supabase -> Authentication -> URL Configuration -> Redirect URLs.
const RESET_PASSWORD_PAGE = new URL("reset-password.html", window.location.href).toString();

const form = document.getElementById("authForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const msgEl = document.getElementById("authMsg");
const submitBtn = document.getElementById("submitBtn");
const googleBtn = document.getElementById("googleBtn");
const switchBtn = document.getElementById("switchBtn");
const switchText = document.getElementById("switchText");
const authTitle = document.getElementById("authTitle");
const authSub = document.getElementById("authSub");
const forgotBtn = document.getElementById("forgotBtn");
const authDivider = document.getElementById("authDivider");

// Children sign in with a username their parent chose (see family.js).
// Must match CHILD_EMAIL_DOMAIN in supabase/functions/family/index.ts.
const CHILD_EMAIL_DOMAIN = "kids.learntulu.invalid";

let mode = "signup"; // "signup" | "login" | "reset"
let captchaToken = null;

window.onTurnstileSuccess = (token) => {
  captchaToken = token;
};
window.onTurnstileExpired = () => {
  captchaToken = null;
};

function resetCaptcha() {
  captchaToken = null;
  if (window.turnstile) window.turnstile.reset();
}

const SUBMIT_LABEL = { signup: "Create account", login: "Log in", reset: "Send reset link" };

function showMessage(text, type) {
  msgEl.textContent = text;
  msgEl.className = "auth-msg " + (type === "error" ? "is-error" : "is-success");
}

function clearMessage() {
  msgEl.textContent = "";
  msgEl.className = "auth-msg";
}

function setLoading(isLoading) {
  submitBtn.disabled = isLoading;
  googleBtn.disabled = isLoading;
  submitBtn.textContent = isLoading ? "Please wait…" : SUBMIT_LABEL[mode];
}

function setMode(nextMode) {
  mode = nextMode;
  clearMessage();
  form.classList.toggle("is-login", mode === "login");
  form.classList.toggle("is-reset", mode === "reset");
  // Google sign-in has no password to reset, so hide it in reset mode
  googleBtn.hidden = mode === "reset";
  authDivider.hidden = mode === "reset";
  // let password managers fill the saved password when logging in
  passwordInput.autocomplete = mode === "login" ? "current-password" : "new-password";
  submitBtn.textContent = SUBMIT_LABEL[mode];
  // a username isn't an email, so logging in needs a plain text box
  const isLogin = mode === "login";
  document.getElementById("emailLabel").textContent = isLogin ? "Email or child's username" : "Email";
  emailInput.type = isLogin ? "text" : "email";
  emailInput.placeholder = isLogin ? "you@example.com or username" : "you@example.com";
  emailInput.autocomplete = isLogin ? "username" : "email";
  emailInput.autocapitalize = "none";

  if (mode === "signup") {
    authTitle.textContent = "Create your account";
    authSub.textContent = "Start your Tulu journey. It's free.";
    switchText.textContent = "Already have an account?";
    switchBtn.textContent = "Log in";
  } else if (mode === "login") {
    authTitle.textContent = "Welcome back";
    authSub.textContent = "Log in to keep your streak going.";
    switchText.textContent = "New here?";
    switchBtn.textContent = "Create an account";
  } else {
    authTitle.textContent = "Reset your password";
    authSub.textContent = "Enter the email you signed up with and we'll send you a link to choose a new password.";
    switchText.textContent = "Remembered it?";
    switchBtn.textContent = "Back to log in";
  }
}

switchBtn.addEventListener("click", () => {
  setMode(mode === "signup" ? "login" : mode === "login" ? "signup" : "login");
});

forgotBtn.addEventListener("click", () => {
  setMode("reset");
  emailInput.focus();
});

// reset-password.html links here with #forgot when a reset link has expired
if (location.hash === "#forgot") setMode("reset");
else if (location.hash === "#login") setMode("login");

googleBtn.addEventListener("click", async () => {
  clearMessage();
  const { error } = await supabaseClient.auth.signInWithOAuth({
    provider: "google",
    options: { redirectTo: REDIRECT_AFTER_AUTH },
  });
  if (error) showMessage(error.message, "error");
  // On success the browser is redirected to Google, then back to
  // REDIRECT_AFTER_AUTH — no further code runs here.
});

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  clearMessage();

  const email = emailInput.value.trim();
  const password = passwordInput.value;
  const name = nameInput.value.trim();

  if (mode === "reset") {
    if (!email) {
      showMessage("Please enter your email.", "error");
      return;
    }
    if (!email.includes("@")) {
      showMessage("Signing in with a username? Ask your parent to set a new password from their Settings page.", "error");
      return;
    }
    if (!captchaToken) {
      showMessage("Please complete the verification check.", "error");
      return;
    }
    setLoading(true);
    const { error } = await supabaseClient.auth.resetPasswordForEmail(email, {
      redirectTo: RESET_PASSWORD_PAGE,
      captchaToken,
    });
    resetCaptcha();
    setLoading(false);
    if (error) {
      showMessage(error.message, "error");
      return;
    }
    // Same message whether or not the email has an account, so the form
    // can't be used to find out who has signed up.
    showMessage("If there's an account for that email, a reset link is on its way. Check your inbox (and spam folder).", "success");
    return;
  }

  if (!email || !password) {
    showMessage(mode === "login" ? "Please fill in both boxes." : "Please fill in email and password.", "error");
    return;
  }
  if (password.length < 6) {
    showMessage("Password must be at least 6 characters.", "error");
    return;
  }
  if (!captchaToken) {
    showMessage("Please complete the verification check.", "error");
    return;
  }

  setLoading(true);

  if (mode === "signup") {
    // `data` here is stored as auth.users.raw_user_meta_data.
    // The DB trigger in SETUP.md copies it into the public.profiles
    // table automatically — no separate client-side insert needed
    // (and a client-side insert would need its own RLS policy anyway).
    const { data, error } = await supabaseClient.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: name || null },
        captchaToken,
      },
    });
    resetCaptcha();

    setLoading(false);

    if (error) {
      showMessage(error.message, "error");
      return;
    }

    if (data.session) {
      // Email confirmation is OFF in your Supabase Auth settings —
      // the user is signed in immediately.
      showMessage("Account created! Redirecting…", "success");
      setTimeout(() => (window.location.href = REDIRECT_AFTER_AUTH), 800);
    } else {
      // Email confirmation is ON — they must click the link we sent.
      showMessage("Check your email to confirm your account.", "success");
    }
  } else {
    const { error } = await supabaseClient.auth.signInWithPassword({
      email: email.includes("@") ? email : `${email.toLowerCase()}@${CHILD_EMAIL_DOMAIN}`,
      password,
      options: { captchaToken },
    });
    resetCaptcha();
    setLoading(false);

    if (error) {
      showMessage(error.message, "error");
      return;
    }
    showMessage("Logged in! Redirecting…", "success");
    setTimeout(() => (window.location.href = REDIRECT_AFTER_AUTH), 500);
  }
});

// If the user is already signed in (e.g. came back via a Google OAuth
// redirect straight to this page), send them on to the app.
supabaseClient.auth.getSession().then(({ data }) => {
  if (data.session) window.location.href = REDIRECT_AFTER_AUTH;
});