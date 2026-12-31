/* ===================================================================
   UNSUBSCRIBE — where the link in each weekly report lands. It waits for
   a click because some mail apps open links by themselves to check them.
=================================================================== */
const SUPABASE_URL = "https://qgeejjbwhpfuhscidogc.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_e-HVubc_pv-VIK504oBDlA_cD_BaPm5";
const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

const unsubBtn = document.getElementById("unsubBtn");
const unsubMsg = document.getElementById("unsubMsg");
const token = new URLSearchParams(location.search).get("token") || "";

function unsubError(text) {
  unsubMsg.textContent = text;
  unsubMsg.className = "auth-msg is-error";
}

if (!/^[0-9a-f-]{36}$/i.test(token)) {
  unsubBtn.hidden = true;
  unsubError("This link is incomplete. You can turn the report off on your Settings page instead.");
}

unsubBtn.addEventListener("click", async () => {
  unsubBtn.disabled = true;
  const { data: found, error } = await supabaseClient.rpc("unsubscribe_reports", { p_token: token });
  unsubBtn.disabled = false;
  if (error) { unsubError("That didn't work. Please try again."); return; }
  if (!found) { unsubError("We don't recognise this link. You can turn the report off on your Settings page instead."); return; }
  unsubBtn.hidden = true;
  unsubMsg.textContent = "";
  document.getElementById("unsubTitle").textContent = "Weekly emails stopped";
  document.getElementById("unsubSub").textContent = "You can turn them back on from the Family card on your Settings page.";
});
