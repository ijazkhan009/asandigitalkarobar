import { createClient as createSupabaseClient } from "@supabase/supabase-js";

// Cookie-free client for public, anonymous reads (Home, Services, Portfolio,
// Testimonials, site settings). Unlike lib/supabase/server.ts, this has no
// request-bound APIs, so it can be used inside a Next.js "use cache" scope.
export function createPublicClient() {
  return createSupabaseClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  );
}
