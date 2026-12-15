"use server";

import { revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdminSession } from "@/lib/supabase/dal";
import { createClient } from "@/lib/supabase/server";

function refresh() {
  revalidatePath("/admin/settings");
  updateTag("site_settings");
}

export async function updateSiteSettings(formData: FormData) {
  await requireAdminSession();
  const supabase = await createClient();

  const field = (name: string) => String(formData.get(name) ?? "").trim() || null;

  const { error } = await supabase
    .from("site_settings")
    .update({
      about_text: field("about_text"),
      fb_url: field("fb_url"),
      insta_url: field("insta_url"),
      linkedin_url: field("linkedin_url"),
      youtube_url: field("youtube_url"),
      contact_email: field("contact_email"),
      contact_phone: field("contact_phone"),
      whatsapp_number: field("whatsapp_number"),
      updated_at: new Date().toISOString(),
    })
    .eq("id", 1);
  if (error) throw new Error(error.message);

  refresh();
  redirect("/admin/settings?saved=1");
}
