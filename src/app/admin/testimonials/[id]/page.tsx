import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdminSession } from "@/lib/supabase/dal";
import { createClient } from "@/lib/supabase/server";
import { updateTestimonial } from "@/app/admin/testimonials/actions";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export const instant = false;

export default async function EditTestimonialPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireAdminSession();
  const { id } = await params;
  const supabase = await createClient();
  const { data: testimonial } = await supabase
    .from("testimonials")
    .select(
      "id, client_name, client_title, company, message, rating, display_order, is_active",
    )
    .eq("id", id)
    .single();

  if (!testimonial) notFound();

  return (
    <div className="mx-auto max-w-2xl px-4 py-16">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Edit Testimonial</h1>
        <Link
          href="/admin/testimonials"
          className="text-sm text-brand-600 hover:underline"
        >
          ← Back to testimonials
        </Link>
      </div>

      <Card className="mt-6">
        <form
          action={updateTestimonial.bind(null, testimonial.id)}
          className="space-y-4"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="client_name" className="block text-sm font-medium">
                Client name
              </label>
              <input
                id="client_name"
                name="client_name"
                required
                defaultValue={testimonial.client_name}
                className="mt-1 w-full rounded-lg border border-border px-3 py-2 text-sm focus:border-brand-500 focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="client_title" className="block text-sm font-medium">
                Title <span className="text-foreground/50">(optional)</span>
              </label>
              <input
                id="client_title"
                name="client_title"
                defaultValue={testimonial.client_title ?? ""}
                className="mt-1 w-full rounded-lg border border-border px-3 py-2 text-sm focus:border-brand-500 focus:outline-none"
              />
            </div>
          </div>
          <div>
            <label htmlFor="company" className="block text-sm font-medium">
              Company <span className="text-foreground/50">(optional)</span>
            </label>
            <input
              id="company"
              name="company"
              defaultValue={testimonial.company ?? ""}
              className="mt-1 w-full rounded-lg border border-border px-3 py-2 text-sm focus:border-brand-500 focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="message" className="block text-sm font-medium">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={3}
              defaultValue={testimonial.message}
              className="mt-1 w-full rounded-lg border border-border px-3 py-2 text-sm focus:border-brand-500 focus:outline-none"
            />
          </div>
          <div className="flex items-end gap-4">
            <div>
              <label htmlFor="rating" className="block text-sm font-medium">
                Rating (1-5)
              </label>
              <input
                id="rating"
                name="rating"
                type="number"
                min={1}
                max={5}
                defaultValue={testimonial.rating ?? undefined}
                className="mt-1 w-24 rounded-lg border border-border px-3 py-2 text-sm focus:border-brand-500 focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="display_order" className="block text-sm font-medium">
                Display order
              </label>
              <input
                id="display_order"
                name="display_order"
                type="number"
                defaultValue={testimonial.display_order}
                className="mt-1 w-24 rounded-lg border border-border px-3 py-2 text-sm focus:border-brand-500 focus:outline-none"
              />
            </div>
            <label className="flex items-center gap-2 pb-2.5 text-sm">
              <input
                type="checkbox"
                name="is_active"
                defaultChecked={testimonial.is_active}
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
