/* ===================================================================
   SETTINGS — opened from the profile icon in the nav. The Family card
   (family.js), then name, password, log out and delete account.
   Uses account-shared.js.
=================================================================== */
document.addEventListener("DOMContentLoaded", async () => {
  document.getElementById("logoutBtn").addEventListener("click", logout);
  const user = await requireSession();
  if (!user) return;
  renderAccount(user, await loadProfile(user));
  await initFamily(user); // family.js
  document.getElementById("dashLoading").hidden = true;
  document.getElementById("dashContent").hidden = false;
  jumpToHash();
});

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

async function logout() {
  await supabaseClient.auth.signOut();
  if (typeof TuluAccountNav !== "undefined") TuluAccountNav.refresh();
  window.location.href = "index.html";
}
