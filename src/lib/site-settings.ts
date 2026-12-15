import { cacheLife, cacheTag } from "next/cache";
import { createPublicClient } from "@/lib/supabase/public";

export type SiteSettings = {
  about_text: string | null;
  fb_url: string | null;
  insta_url: string | null;
  linkedin_url: string | null;
  youtube_url: string | null;
  contact_email: string | null;
  contact_phone: string | null;
  whatsapp_number: string | null;
};

const DEFAULT_SETTINGS: SiteSettings = {
  about_text: null,
  fb_url: null,
  insta_url: null,
  linkedin_url: null,
  youtube_url: null,
  contact_email: null,
  contact_phone: null,
  whatsapp_number: null,
};

// Falls back to defaults (instead of throwing) when Supabase isn't configured
// yet or the request fails, so the site still renders during setup.
export async function getSiteSettings(): Promise<SiteSettings> {
  "use cache";
  cacheLife("minutes");
  cacheTag("site_settings");

  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    return DEFAULT_SETTINGS;
  }

  try {
    const supabase = createPublicClient();
    const { data, error } = await supabase
      .from("site_settings")
      .select(
        "about_text, fb_url, insta_url, linkedin_url, youtube_url, contact_email, contact_phone, whatsapp_number",
      )
      .eq("id", 1)
      .single();

    if (error || !data) return DEFAULT_SETTINGS;
    return data;
  } catch {
    return DEFAULT_SETTINGS;
  }
}
