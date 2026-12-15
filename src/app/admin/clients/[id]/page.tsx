import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdminSession } from "@/lib/supabase/dal";
import { createClient } from "@/lib/supabase/server";
import { updateClientProject } from "@/app/admin/clients/actions";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export const instant = false;

export default async function EditClientPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireAdminSession();
  const { id } = await params;
  const supabase = await createClient();
  const { data: client } = await supabase
    .from("clients")
    .select("id, name, logo_url, project_type, details, project_link, display_order, is_active")
    .eq("id", id)
    .single();

  if (!client) notFound();

  return (
    <div className="mx-auto max-w-2xl px-4 py-16">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Edit Client</h1>
        <Link href="/admin/clients" className="text-sm text-brand-600 hover:underline">
          ← Back to clients
        </Link>
      </div>

      <Card className="mt-6">
        <form action={updateClientProject.bind(null, client.id)} className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium">
              Client name
            </label>
            <input
              id="name"
              name="name"
              required
              defaultValue={client.name}
              className="mt-1 w-full rounded-lg border border-border px-3 py-2 text-sm focus:border-brand-500 focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="project_type" className="block text-sm font-medium">
              Project type
            </label>
            <input
              id="project_type"
              name="project_type"
              defaultValue={client.project_type ?? ""}
              className="mt-1 w-full rounded-lg border border-border px-3 py-2 text-sm focus:border-brand-500 focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="details" className="block text-sm font-medium">
              Details
            </label>
            <textarea
              id="details"
              name="details"
              rows={3}
              defaultValue={client.details ?? ""}
              className="mt-1 w-full rounded-lg border border-border px-3 py-2 text-sm focus:border-brand-500 focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="logo_url" className="block text-sm font-medium">
              Logo URL <span className="font-normal text-foreground/50">(optional)</span>
            </label>
            <input
              id="logo_url"
              name="logo_url"
              type="url"
              defaultValue={client.logo_url ?? ""}
              className="mt-1 w-full rounded-lg border border-border px-3 py-2 text-sm focus:border-brand-500 focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="project_link" className="block text-sm font-medium">
              Project link <span className="font-normal text-foreground/50">(optional)</span>
            </label>
            <input
              id="project_link"
              name="project_link"
              type="url"
              defaultValue={client.project_link ?? ""}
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
                defaultValue={client.display_order}
                className="mt-1 w-24 rounded-lg border border-border px-3 py-2 text-sm focus:border-brand-500 focus:outline-none"
              />
            </div>
            <label className="flex items-center gap-2 pb-2.5 text-sm">
              <input
                type="checkbox"
                name="is_active"
                defaultChecked={client.is_active}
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
