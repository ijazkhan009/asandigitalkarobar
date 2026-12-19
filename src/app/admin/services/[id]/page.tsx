import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdminSession } from "@/lib/supabase/dal";
import { createClient } from "@/lib/supabase/server";
import { updateService } from "@/app/admin/services/actions";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export const instant = false;

export default async function EditServicePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireAdminSession();
  const { id } = await params;
  const supabase = await createClient();
  const { data: service } = await supabase
    .from("services")
    .select("id, title, description, icon_url, display_order, is_active")
    .eq("id", id)
    .single();

  if (!service) notFound();

  return (
    <div className="mx-auto max-w-2xl px-4 py-16">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Edit Service</h1>
        <Link href="/admin/services" className="text-sm text-brand-600 hover:underline">
          ← Back to services
        </Link>
      </div>

      <Card className="mt-6">
        <form action={updateService.bind(null, service.id)} className="space-y-4">
          <div>
            <label htmlFor="title" className="block text-sm font-medium">
              Title
            </label>
            <input
              id="title"
              name="title"
              required
              defaultValue={service.title}
              className="mt-1 w-full rounded-lg border border-border px-3 py-2 text-sm focus:border-brand-500 focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="description" className="block text-sm font-medium">
              Description
            </label>
            <textarea
              id="description"
              name="description"
              required
              rows={3}
              defaultValue={service.description}
              className="mt-1 w-full rounded-lg border border-border px-3 py-2 text-sm focus:border-brand-500 focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="icon_url" className="block text-sm font-medium">
              Image URL <span className="font-normal text-foreground/50">(optional)</span>
            </label>
            <input
              id="icon_url"
              name="icon_url"
              defaultValue={service.icon_url ?? ""}
              placeholder="e.g. /images/services/web-development.svg"
              className="mt-1 w-full rounded-lg border border-border px-3 py-2 text-sm focus:border-brand-500 focus:outline-none"
            />
          </div>
          <div className="flex items-end gap-4">
            <div>
              <label htmlFor="display_order" className="block text-sm font-medium">
                Display order
              </label>
              <input
                id="display_order"
                name="display_order"
                type="number"
                defaultValue={service.display_order}
                className="mt-1 w-24 rounded-lg border border-border px-3 py-2 text-sm focus:border-brand-500 focus:outline-none"
              />
            </div>
            <label className="flex items-center gap-2 pb-2.5 text-sm">
              <input
                type="checkbox"
                name="is_active"
                defaultChecked={service.is_active}
              />
              Active (visible on site)
            </label>
          </div>
          <Button type="submit">Save changes</Button>
        </form>
      </Card>
    </div>
  );
}
