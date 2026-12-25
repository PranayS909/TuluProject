/* ===================================================================
   RESET PASSWORD — where the "reset your password" email link lands
   (sent from register.html via resetPasswordForEmail in auth.js).

   Supabase reads the recovery token from the link, signs the learner in
   for this purpose and fires PASSWORD_RECOVERY; we then let them choose
   a new password with updateUser(). A signed-in learner who opens this
   page directly can use it to change their password too.
=================================================================== */
const SUPABASE_URL = "https://qgeejjbwhpfuhscidogc.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_e-HVubc_pv-VIK504oBDlA_cD_BaPm5";

const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
const REDIRECT_AFTER_RESET = new URL("dashboard.html", window.location.href).toString();

const form = document.getElementById("resetForm");
const passwordInput = document.getElementById("newPassword");
const confirmInput = document.getElementById("confirmPassword");
const submitBtn = document.getElementById("resetSubmit");
const msgEl = document.getElementById("resetMsg");
const statusEl = document.getElementById("resetStatus");
const titleEl = document.getElementById("resetTitle");
const subEl = document.getElementById("resetSub");

let ready = false;

function showMessage(text, type) {
  msgEl.textContent = text;
  msgEl.className = "auth-msg " + (type === "error" ? "is-error" : "is-success");
}

// The link worked (or the learner is already signed in): show the form.
function enableForm(isRecovery) {
  if (ready) return;
  ready = true;
  statusEl.textContent = "";
  form.hidden = false;
  if (!isRecovery) {
    titleEl.textContent = "Change your password";
    subEl.textContent = "Choose a new password for your account.";
  }
  passwordInput.focus();
}

// No session: the link was used already, has expired, or was opened in
// a different browser from the one that requested it.
function showInvalid(reason) {
  if (ready) return;
  form.hidden = true;
  titleEl.textContent = "This link has expired";
  subEl.textContent = "Reset links only work once and for a limited time.";
  statusEl.innerHTML = `${reason ? `<span class="auth-msg is-error">${reason.replace(/[<>&]/g, "")}</span><br>` : ""}<a class="btn btn-dark btn-lg auth-submit" href="register.html#forgot">Send a new reset link</a>`;
}

supabaseClient.auth.onAuthStateChange((event, session) => {
  if (typeof TuluAccountNav !== "undefined") TuluAccountNav.refresh();
  if (event === "PASSWORD_RECOVERY") enableForm(true);
  else if (session && event === "SIGNED_IN") enableForm(true);
});

// Supabase puts errors in the link itself, e.g. #error_description=Email+link+is+invalid+or+has+expired
const linkParams = new URLSearchParams(location.hash.replace(/^#/, "") + "&" + location.search.replace(/^\?/, ""));
const linkError = linkParams.get("error_description");

// getSession() waits until Supabase has finished reading the link
supabaseClient.auth.getSession().then(({ data }) => {
  if (data.session) enableForm(linkParams.get("type") === "recovery" || linkParams.has("code"));
  else showInvalid(linkError);
});

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const password = passwordInput.value;

  if (password.length < 6) {
    showMessage("Password must be at least 6 characters.", "error");
    return;
  }
  if (password !== confirmInput.value) {
    showMessage("The two passwords don't match.", "error");
    return;
  }

  submitBtn.disabled = true;
  submitBtn.textContent = "Saving…";
  const { error } = await supabaseClient.auth.updateUser({ password });
  submitBtn.disabled = false;
  submitBtn.textContent = "Save new password";

  if (error) {
    showMessage(error.message, "error");
    return;
  }
  showMessage("Password updated. Taking you to your dashboard…", "success");
  setTimeout(() => (window.location.href = REDIRECT_AFTER_RESET), 1200);
});
