import Link from "next/link";
import { requireAdminSession } from "@/lib/supabase/dal";
import { createClient } from "@/lib/supabase/server";
import { createService, deleteService } from "@/app/admin/services/actions";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export const instant = false;

export default async function AdminServicesPage() {
  await requireAdminSession();
  const supabase = await createClient();
  const { data: services, error } = await supabase
    .from("services")
    .select("id, title, description, icon_url, display_order, is_active")
    .order("display_order", { ascending: true });

  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Services</h1>
        <Link href="/admin" className="text-sm text-brand-600 hover:underline">
          ← Back to dashboard
        </Link>
      </div>

      <Card className="mt-6">
        <h2 className="font-semibold">Add a new service</h2>
        <form action={createService} className="mt-4 space-y-4">
          <div>
            <label htmlFor="title" className="block text-sm font-medium">
              Title
            </label>
            <input
              id="title"
              name="title"
              required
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
                defaultValue={0}
                className="mt-1 w-24 rounded-lg border border-border px-3 py-2 text-sm focus:border-brand-500 focus:outline-none"
              />
            </div>
            <label className="flex items-center gap-2 pb-2.5 text-sm">
              <input type="checkbox" name="is_active" defaultChecked />
              Active (visible on site)
            </label>
          </div>
          <Button type="submit">Add service</Button>
        </form>
      </Card>

      <div className="mt-8 space-y-4">
        {error && <p className="text-sm text-red-600">{error.message}</p>}
        {!error && (!services || services.length === 0) && (
          <p className="text-sm text-foreground/50">No services yet.</p>
        )}
        {services?.map((service) => (
          <Card key={service.id}>
            <div className="flex items-start justify-between gap-4">
              <div className="flex gap-3">
                {service.icon_url && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={service.icon_url}
                    alt=""
                    width={40}
                    height={40}
                    className="h-10 w-10 shrink-0 rounded-lg"
                  />
                )}
                <div>
                  <p className="font-semibold">
                    {service.title}{" "}
                    {!service.is_active && (
                      <span className="ml-2 rounded-full bg-surface-muted px-2 py-0.5 text-xs font-normal text-foreground/50">
                        inactive
                      </span>
                    )}
                  </p>
                  <p className="mt-1 text-sm text-foreground/70">
                    {service.description}
                  </p>
                  <p className="mt-1 text-xs text-foreground/40">
                    Order: {service.display_order}
                  </p>
                </div>
              </div>
              <div className="flex shrink-0 gap-2">
                <Button href={`/admin/services/${service.id}`} variant="outline" size="sm">
                  Edit
                </Button>
                <form action={deleteService.bind(null, service.id)}>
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
