import Link from "next/link";
import { requireAdminSession } from "@/lib/supabase/dal";
import { createClient } from "@/lib/supabase/server";
import { createClientProject, deleteClientProject } from "@/app/admin/clients/actions";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export const instant = false;

export default async function AdminClientsPage() {
  await requireAdminSession();
  const supabase = await createClient();
  const { data: clients, error } = await supabase
    .from("clients")
    .select("id, name, logo_url, project_type, details, project_link, display_order, is_active")
    .order("display_order", { ascending: true });

  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Clients & Projects</h1>
        <Link href="/admin" className="text-sm text-brand-600 hover:underline">
          ← Back to dashboard
        </Link>
      </div>

      <Card className="mt-6">
        <h2 className="font-semibold">Add a new client</h2>
        <form action={createClientProject} className="mt-4 space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium">
              Client name
            </label>
            <input
              id="name"
              name="name"
              required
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
              placeholder="e.g. E-commerce, Mobile App, Branding"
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
                defaultValue={0}
                className="mt-1 w-24 rounded-lg border border-border px-3 py-2 text-sm focus:border-brand-500 focus:outline-none"
              />
            </div>
            <label className="flex items-center gap-2 pb-2.5 text-sm">
              <input type="checkbox" name="is_active" defaultChecked />
              Active (visible on site)
            </label>
          </div>
          <Button type="submit">Add client</Button>
        </form>
      </Card>

      <div className="mt-8 space-y-4">
        {error && <p className="text-sm text-red-600">{error.message}</p>}
        {!error && (!clients || clients.length === 0) && (
          <p className="text-sm text-foreground/50">No clients yet.</p>
        )}
        {clients?.map((client) => (
          <Card key={client.id}>
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-semibold">
                  {client.name}{" "}
                  {!client.is_active && (
                    <span className="ml-2 rounded-full bg-surface-muted px-2 py-0.5 text-xs font-normal text-foreground/50">
                      inactive
                    </span>
                  )}
                </p>
                {client.project_type && (
                  <p className="mt-1 text-sm text-brand-600">{client.project_type}</p>
                )}
                {client.details && (
                  <p className="mt-1 text-sm text-foreground/70">{client.details}</p>
                )}
                <p className="mt-1 text-xs text-foreground/40">
                  Order: {client.display_order}
                </p>
              </div>
              <div className="flex shrink-0 gap-2">
                <Button href={`/admin/clients/${client.id}`} variant="outline" size="sm">
                  Edit
                </Button>
                <form action={deleteClientProject.bind(null, client.id)}>
                  <Button type="submit" variant="outline" size="sm">
                    Delete
                  </Button>
                </form>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
