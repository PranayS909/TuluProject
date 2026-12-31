/* ===================================================================
   FAMILY — the two things a parent does that need admin rights:
     { action:"add", name, username, password, consent:true }
     { action:"reset-password", childId, password }
   Called from family.js with the parent's own sign-in token.
=================================================================== */
import { adminClient } from "../_shared/admin.ts";

// Must match CHILD_EMAIL_DOMAIN in auth.js. ".invalid" can never be a
// real domain, so these addresses can't receive mail.
const CHILD_EMAIL_DOMAIN = "kids.learntulu.invalid";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info, x-supabase-api-version",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const reply = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { ...CORS, "Content-Type": "application/json" } });
const fail = (status: number, error: string) => reply(status, { error });

const validPassword = (p: unknown): p is string => typeof p === "string" && p.length >= 6 && p.length <= 72;

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return fail(405, "Method not allowed.");

  try {
    const admin = adminClient();
    const token = (req.headers.get("Authorization") || "").replace(/^Bearer\s+/i, "");
    const { data: auth } = await admin.auth.getUser(token);
    const parent = auth?.user;
    if (!parent) return fail(401, "Please sign in again.");

    const body = await req.json().catch(() => null);
    if (!body || typeof body !== "object") return fail(400, "Something was missing. Please try again.");
    if (!validPassword(body.password)) return fail(400, "The password must be 6 to 72 characters.");

    if (body.action === "reset-password") {
      const { data: allowed, error } = await admin.rpc("is_parent_of", { p_parent: parent.id, p_child: body.childId });
      if (error || !allowed) return fail(403, "You can only do this for your own child.");
      const { error: updateError } = await admin.auth.admin.updateUserById(body.childId, { password: body.password });
      if (updateError) return fail(400, updateError.message);
      return reply(200, { ok: true });
    }

    if (body.action === "add") {
      const name = String(body.name ?? "").replace(/\s+/g, " ").trim();
      const username = String(body.username ?? "").trim().toLowerCase();
      if (!name || name.length > 80) return fail(400, "Please enter your child's name.");
      if (!/^[a-z0-9_]{3,20}$/.test(username)) {
        return fail(400, "Usernames are 3 to 20 letters, numbers or underscores.");
      }
      if (body.consent !== true) return fail(400, "Please confirm you're the child's parent or guardian.");

      const { data: canAdd, error: checkError } = await admin.rpc("can_add_child", { p_parent: parent.id });
      if (checkError) throw checkError;
      if (!canAdd) return fail(403, "This account can't add another child. The limit is 6.");

      const { data: created, error } = await admin.auth.admin.createUser({
        email: `${username}@${CHILD_EMAIL_DOMAIN}`,
        password: body.password,
        email_confirm: true,
        user_metadata: { full_name: name },
        app_metadata: { is_child: true, username },
      });
      if (error) {
        return error.code === "email_exists"
          ? fail(409, "That username is taken. Please try another.")
          : fail(400, error.message);
      }
      const { error: linkError } = await admin.rpc("register_child", {
        p_parent: parent.id, p_child: created.user.id, p_username: username, p_name: name,
      });
      if (linkError) {
        await admin.auth.admin.deleteUser(created.user.id); // don't leave a half-made account
        throw linkError;
      }
      return reply(200, { ok: true });
    }

    return fail(400, "Unknown action.");
  } catch (err) {
    console.error(err);
    return fail(500, "Something went wrong. Please try again.");
  }
});
