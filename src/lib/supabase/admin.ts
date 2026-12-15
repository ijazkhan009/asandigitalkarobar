import { createClient } from "@supabase/supabase-js";

// Server-only client using the secret key (bypasses RLS). Never import this
// from a Client Component or anything bundled for the browser — SUPABASE_SECRET_KEY
// has no NEXT_PUBLIC_ prefix, so Next.js won't expose it to client code, but this
// file should still only ever be imported from Route Handlers / Server Actions.
export function createAdminClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const secretKey = process.env.SUPABASE_SECRET_KEY;
  if (!url || !secretKey) {
    throw new Error("Supabase admin client is not configured.");
  }
  return createClient(url, secretKey);
}
