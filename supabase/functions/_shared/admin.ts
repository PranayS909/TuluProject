import { createClient } from "npm:@supabase/supabase-js@2";

// Full-access client. Supabase provides these variables to every Edge
// Function; the key must never reach the browser.
export function adminClient() {
  const secrets = JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS") || "{}");
  const key = secrets.default || Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
  return createClient(Deno.env.get("SUPABASE_URL")!, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
