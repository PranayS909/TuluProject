/* ===================================================================
   WEEKLY REPORT — emails every parent who turned reports on. Started by
   the schedule in SETUP.md (section 11). Safe to run more than once: each
   parent is marked in report_log before sending.
   Needs: CRON_SECRET, RESEND_API_KEY, REPORT_FROM, SITE_URL.
=================================================================== */
import { adminClient } from "../_shared/admin.ts";
import { buildEmail, weekEnd } from "../_shared/report.mjs";

const BATCH = 100; // the most Resend accepts in one request

Deno.serve(async (req) => {
  const env = (name: string) => {
    const value = Deno.env.get(name);
    if (!value) throw new Error(`${name} is not set`);
    return value;
  };
  try {
    if (req.headers.get("x-cron-secret") !== env("CRON_SECRET")) return new Response("Not allowed", { status: 401 });
    const settings = { siteUrl: env("SITE_URL"), from: env("REPORT_FROM") };
    const apiKey = env("RESEND_API_KEY");
    const admin = adminClient();
    const p_end = weekEnd();

    const { data: due, error } = await admin.rpc("reports_due", { p_end });
    if (error) throw error;

    let sent = 0, failed = 0;
    for (let i = 0; i < due.length; i += BATCH) {
      const chunk = due.slice(i, i + BATCH);
      const { data: claimed, error: claimError } = await admin.rpc("claim_reports", {
        p_parents: chunk.map((r: { parent_id: string }) => r.parent_id), p_end,
      });
      if (claimError) throw claimError;
      const mine = chunk.filter((r: { parent_id: string }) => claimed.includes(r.parent_id));
      if (!mine.length) continue;

      // If the connection drops we can't tell whether the emails went out,
      // so those stay claimed: a missed report beats a double one.
      const res = await fetch("https://api.resend.com/emails/batch", {
        method: "POST",
        headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
        body: JSON.stringify(mine.map((r: unknown) => buildEmail(r, settings))),
      });
      if (res.ok) { sent += mine.length; continue; }

      failed += mine.length;
      console.error("Resend refused a batch:", res.status, await res.text());
      const { error: releaseError } = await admin.rpc("release_reports", {
        p_parents: mine.map((r: { parent_id: string }) => r.parent_id), p_end,
      });
      if (releaseError) console.error("Could not release reports:", releaseError.message);
    }
    return Response.json({ week: p_end, sent, failed }, { status: failed ? 502 : 200 });
  } catch (err) {
    console.error(err);
    return new Response("Failed", { status: 500 });
  }
});
