/* ===================================================================
   FAMILY CARD on the settings page.
   Parents: add a child, see each child's week, reset a password, invite
   the other parent, and turn the weekly email on or off.
   Children: see who can follow their progress.
   Data comes from my_family() (supabase-schema-family.sql). Adding a child
   and resetting a password go through the `family` Edge Function.
   Uses supabaseClient, COURSES and setMsg from account-shared.js.
=================================================================== */
async function initFamily(user) {
  const isChild = !!(user.app_metadata && user.app_metadata.is_child);
  if (isChild) {
    // their parent looks after the password and the account
    document.getElementById("acctEmail").textContent = user.app_metadata.username || "";
    document.getElementById("passwordRow").hidden = true;
    document.getElementById("deleteBox").hidden = true;
  }
  await loadFamily();
}

async function loadFamily(message) {
  const { data, error } = await supabaseClient.rpc("my_family");
  if (error) {
    console.warn("Could not load family:", error.message); // e.g. the SQL file hasn't been run
    if (message) setMsg(document.getElementById("familyMsg"), "That worked, but we couldn't refresh the page. Please reload it.", "success");
    return;
  }
  const body = document.getElementById("familyBody");
  body.innerHTML = "";
  if (data.is_child) renderForChild(body, data);
  else renderForParent(body, data);
  document.getElementById("family").hidden = false;
  if (message) setMsg(document.getElementById("familyMsg"), message, "success");
}

// Small helper: names typed by people only ever go in as text.
function famEl(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text != null) node.textContent = text;
  if (tag === "button") node.type = "button";
  return node;
}

function renderForChild(body, data) {
  const names = data.parents.join(" and ") || "Your parent";
  body.append(famEl("p", "acct-hint", `${names} can see your progress: the days you practise, your XP, your streak, and the units and stories you do.`));
}

function renderForParent(body, data) {
  data.children.forEach((c) => body.append(childPanel(c)));
  if (!data.children.length) {
    body.append(famEl("p", "acct-hint fam-gap", "Give your child their own sign-in, no email needed, and follow how their Tulu is going."));
  }

  if (data.children.length) {
    const label = famEl("label", "fam-check");
    const box = famEl("input");
    box.type = "checkbox";
    box.checked = data.reports;
    label.append(box, famEl("span", "", "Email me a progress report every Sunday"));
    box.addEventListener("change", async () => {
      box.disabled = true;
      const { error } = await supabaseClient.rpc("set_weekly_report", { p_enabled: box.checked });
      box.disabled = false;
      if (error) box.checked = !box.checked;
      setMsg(msg, error ? "Couldn't change that. Please try again." : box.checked ? "Weekly report turned on." : "Weekly report turned off.", error ? "error" : "success");
    });
    body.append(label);
  }

  const msg = famEl("p", "auth-msg fam-gap");
  msg.id = "familyMsg";
  msg.setAttribute("role", "status");
  body.append(msg);

  body.append(addChildForm(data), joinForm());
}

/* ---------- one child ---------- */
function childPanel({ week, other_parent: otherParent }) {
  const panel = famEl("div", "fam-child");
  panel.append(famEl("h3", "fam-name", week.name), famEl("p", "acct-hint", `Signs in as ${week.username}`));

  const unit = (key) => { const c = COURSES.find((x) => x.key === key); return c ? `${c.name}: ${c.title}` : key; };
  const lines = week.days
    ? [`Practised ${week.days} of the last 7 days · ${week.xp} XP earned`]
    : ["No practice in the last 7 days"];
  if (week.finished.length) lines.push(`Finished ${week.finished.map(unit).join("; ")}`);
  if (week.working_on) lines.push(`Working on ${unit(week.working_on)}`);
  if (otherParent) lines.push(`Also followed by ${otherParent}`);
  lines.forEach((t) => panel.append(famEl("p", "fam-line", t)));

  const actions = famEl("div", "fam-actions");
  const msg = famEl("p", "auth-msg");
  msg.setAttribute("role", "status");

  // --- new password ---
  const form = famEl("form", "acct-row");
  form.hidden = true;
  const input = passwordBox(`New password for ${week.name}`);
  const save = famEl("button", "btn", "Save");
  save.type = "submit";
  form.append(input, save);
  const reset = famEl("button", "btn btn-sm", "New password");
  reset.addEventListener("click", () => { form.hidden = !form.hidden; if (!form.hidden) input.focus(); });
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (input.value.length < 6) { setMsg(msg, "Password must be at least 6 characters.", "error"); return; }
    save.disabled = true;
    const error = await callFamily({ action: "reset-password", childId: week.id, password: input.value });
    save.disabled = false;
    if (error) { setMsg(msg, error, "error"); return; }
    input.value = "";
    form.hidden = true;
    setMsg(msg, "New password saved.", "success");
  });
  actions.append(reset);

  // --- the other parent ---
  if (!otherParent) {
    const invite = famEl("button", "btn btn-sm", "Invite other parent");
    invite.addEventListener("click", async () => {
      invite.disabled = true;
      const { data: code, error } = await supabaseClient.rpc("create_family_invite", { p_child: week.id });
      invite.disabled = false;
      if (error) { setMsg(msg, error.message, "error"); return; }
      setMsg(msg, `Code: ${code}. Give it to the other parent to enter on their own Settings page. It works once, within 24 hours.`, "success");
    });
    actions.append(invite);
  }

  // --- remove ---
  const remove = famEl("button", "btn btn-sm btn-danger", "Remove");
  remove.addEventListener("click", async () => {
    const warning = otherParent
      ? `Stop following ${week.name}? ${otherParent} will still be linked.`
      : `Remove ${week.name}? This permanently deletes their account and all their progress. It can't be undone.`;
    if (!confirm(warning)) return;
    remove.disabled = true;
    const { data: deleted, error } = await supabaseClient.rpc("remove_child", { p_child: week.id });
    remove.disabled = false;
    if (error) { setMsg(msg, "Couldn't remove them. Please try again.", "error"); return; }
    loadFamily(deleted ? `${week.name}'s account has been deleted.` : `You no longer follow ${week.name}.`);
  });
  actions.append(remove);

  panel.append(actions, form, msg);
  return panel;
}

/* ---------- forms ---------- */
function passwordBox(label) {
  const input = famEl("input", "auth-input");
  input.type = "password";
  input.autocomplete = "new-password";
  input.placeholder = "At least 6 characters";
  input.maxLength = 72;
  input.setAttribute("aria-label", label);
  return input;
}

function addChildForm(data) {
  const box = famEl("details", "fam-more");
  box.innerHTML = `
    <summary>Add a child</summary>
    <form class="auth-form" novalidate>
      <label class="auth-label">Child's name
        <input class="auth-input" name="childName" maxlength="80" autocomplete="off"></label>
      <label class="auth-label">Username
        <input class="auth-input" name="childUser" maxlength="20" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="Letters, numbers or _"></label>
      <label class="auth-label">Password
        <input class="auth-input" type="password" name="childPass" maxlength="72" autocomplete="new-password" placeholder="At least 6 characters"></label>
      <label class="fam-check"><input type="checkbox" name="consent">
        <span>I'm this child's parent or guardian, and I agree to Learn Tulu saving their name and progress as the <a href="privacy.html">Privacy Policy</a> describes.</span></label>
      <label class="fam-check" data-reports><input type="checkbox" name="reports">
        <span>Email me a progress report every Sunday.</span></label>
      <p class="auth-msg" role="alert"></p>
      <button type="submit" class="btn btn-dark">Add child</button>
    </form>`;
  const form = box.querySelector("form");
  const msg = box.querySelector(".auth-msg");
  const button = box.querySelector("button");
  box.querySelector("[data-reports]").hidden = data.reports || data.children.length > 0;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const f = form.elements;
    const name = f.childName.value.trim();
    const username = f.childUser.value.trim().toLowerCase();
    if (!name) { setMsg(msg, "Please enter your child's name.", "error"); return; }
    if (!/^[a-z0-9_]{3,20}$/.test(username)) { setMsg(msg, "Usernames are 3 to 20 letters, numbers or underscores.", "error"); return; }
    if (f.childPass.value.length < 6) { setMsg(msg, "Password must be at least 6 characters.", "error"); return; }
    if (!f.consent.checked) { setMsg(msg, "Please confirm you're the child's parent or guardian.", "error"); return; }

    button.disabled = true;
    setMsg(msg, "Adding…");
    const error = await callFamily({ action: "add", name, username, password: f.childPass.value, consent: true });
    if (error) { button.disabled = false; setMsg(msg, error, "error"); return; }

    let done = `${name} can now log in with the username ${username}.`;
    if (f.reports.checked) {
      const { error: reportError } = await supabaseClient.rpc("set_weekly_report", { p_enabled: true });
      if (reportError) done += " We couldn't turn on the weekly report, so please try the tick box above.";
    }
    loadFamily(done);
  });
  return box;
}

function joinForm() {
  const box = famEl("details", "fam-more");
  box.innerHTML = `
    <summary>I have a code from the other parent</summary>
    <form class="acct-row" novalidate>
      <input class="auth-input" name="code" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-label="Family code" placeholder="Family code">
      <button type="submit" class="btn">Link</button>
    </form>
    <p class="auth-msg" role="alert"></p>`;
  const form = box.querySelector("form");
  const button = box.querySelector("button");
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    button.disabled = true;
    const { error } = await supabaseClient.rpc("accept_family_invite", { p_code: form.elements.code.value });
    button.disabled = false;
    if (error) { setMsg(box.querySelector(".auth-msg"), error.message, "error"); return; }
    loadFamily("Linked. Turn on the weekly report above if you'd like it by email.");
  });
  return box;
}

// Calls the Edge Function. Returns an error message, or null if it worked.
async function callFamily(body) {
  const { error } = await supabaseClient.functions.invoke("family", { body });
  if (!error) return null;
  try { return (await error.context.json()).error || "Something went wrong. Please try again."; }
  catch (e) { return "We couldn't reach the server. Please try again."; }
}
