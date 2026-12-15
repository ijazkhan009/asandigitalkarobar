import Link from "next/link";
import { requireAdminSession } from "@/lib/supabase/dal";
import { createClient } from "@/lib/supabase/server";
import { updateSiteSettings } from "@/app/admin/settings/actions";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export const instant = false;

export default async function AdminSettingsPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string }>;
}) {
  await requireAdminSession();
  const { saved } = await searchParams;
  const supabase = await createClient();
  const { data: settings } = await supabase
    .from("site_settings")
    .select(
      "about_text, fb_url, insta_url, linkedin_url, youtube_url, contact_email, contact_phone, whatsapp_number",
    )
    .eq("id", 1)
    .single();

  return (
    <div className="mx-auto max-w-2xl px-4 py-16">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Site Settings</h1>
        <Link href="/admin" className="text-sm text-brand-600 hover:underline">
          ← Back to dashboard
        </Link>
      </div>

      {saved && (
        <p className="mt-4 rounded-lg bg-green-50 px-4 py-2 text-sm text-green-700">
          Settings saved.
        </p>
      )}

      <Card className="mt-6">
        <form action={updateSiteSettings} className="space-y-4">
          <div>
            <label htmlFor="about_text" className="block text-sm font-medium">
              About text
            </label>
            <textarea
              id="about_text"
              name="about_text"
              rows={4}
              defaultValue={settings?.about_text ?? ""}
              placeholder="Shown on the About page. Leave blank to use the default copy."
              className="mt-1 w-full rounded-lg border border-border px-3 py-2 text-sm focus:border-brand-500 focus:outline-none"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="contact_email" className="block text-sm font-medium">
                Contact email
              </label>
              <input
                id="contact_email"
                name="contact_email"
                type="email"
                defaultValue={settings?.contact_email ?? ""}
                className="mt-1 w-full rounded-lg border border-border px-3 py-2 text-sm focus:border-brand-500 focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="contact_phone" className="block text-sm font-medium">
                Contact phone
              </label>
              <input
                id="contact_phone"
                name="contact_phone"
                defaultValue={settings?.contact_phone ?? ""}
                className="mt-1 w-full rounded-lg border border-border px-3 py-2 text-sm focus:border-brand-500 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="whatsapp_number" className="block text-sm font-medium">
              WhatsApp number
            </label>
            <input
              id="whatsapp_number"
              name="whatsapp_number"
              placeholder="e.g. +923001234567"
              defaultValue={settings?.whatsapp_number ?? ""}
              className="mt-1 w-full rounded-lg border border-border px-3 py-2 text-sm focus:border-brand-500 focus:outline-none"
            />
          </div>

          <h2 className="pt-2 font-semibold">Social links</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="fb_url" className="block text-sm font-medium">
                Facebook URL
              </label>
              <input
                id="fb_url"
                name="fb_url"
                type="url"
                defaultValue={settings?.fb_url ?? ""}
                className="mt-1 w-full rounded-lg border border-border px-3 py-2 text-sm focus:border-brand-500 focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="insta_url" className="block text-sm font-medium">
                Instagram URL
              </label>
              <input
                id="insta_url"
                name="insta_url"
                type="url"
                defaultValue={settings?.insta_url ?? ""}
                className="mt-1 w-full rounded-lg border border-border px-3 py-2 text-sm focus:border-brand-500 focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="linkedin_url" className="block text-sm font-medium">
                LinkedIn URL
              </label>
              <input
                id="linkedin_url"
                name="linkedin_url"
                type="url"
                defaultValue={settings?.linkedin_url ?? ""}
                className="mt-1 w-full rounded-lg border border-border px-3 py-2 text-sm focus:border-brand-500 focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="youtube_url" className="block text-sm font-medium">
                YouTube URL
              </label>
              <input
                id="youtube_url"
                name="youtube_url"
                type="url"
                defaultValue={settings?.youtube_url ?? ""}
                className="mt-1 w-full rounded-lg border border-border px-3 py-2 text-sm focus:border-brand-500 focus:outline-none"
              />
            </div>
          </div>

          <Button type="submit">Save settings</Button>
        </form>
      </Card>
    </div>
  );
}
