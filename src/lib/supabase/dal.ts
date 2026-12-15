import "server-only";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

// Authoritative session check for admin pages/route handlers. The proxy
// (src/proxy.ts) only does a fast, optimistic cookie check — this is the
// real check that should sit close to any admin data access.
export async function requireAdminSession() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/admin/login");
  }

  return user;
}
