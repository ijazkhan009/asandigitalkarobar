import Link from "next/link";
import { requireAdminSession } from "@/lib/supabase/dal";
import { createClient } from "@/lib/supabase/server";
import { createTestimonial, deleteTestimonial } from "@/app/admin/testimonials/actions";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export const instant = false;

export default async function AdminTestimonialsPage() {
  await requireAdminSession();
  const supabase = await createClient();
  const { data: testimonials, error } = await supabase
    .from("testimonials")
    .select("id, client_name, client_title, company, message, rating, display_order, is_active")
    .order("display_order", { ascending: true });

  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Testimonials</h1>
        <Link href="/admin" className="text-sm text-brand-600 hover:underline">
          ← Back to dashboard
        </Link>
      </div>

      <Card className="mt-6">
        <h2 className="font-semibold">Add a new testimonial</h2>
        <form action={createTestimonial} className="mt-4 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="client_name" className="block text-sm font-medium">
                Client name
              </label>
              <input
                id="client_name"
                name="client_name"
                required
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
                defaultValue={0}
                className="mt-1 w-24 rounded-lg border border-border px-3 py-2 text-sm focus:border-brand-500 focus:outline-none"
              />
            </div>
            <label className="flex items-center gap-2 pb-2.5 text-sm">
              <input type="checkbox" name="is_active" defaultChecked />
              Active (visible on site)
            </label>
          </div>
          <Button type="submit">Add testimonial</Button>
        </form>
      </Card>

      <div className="mt-8 space-y-4">
        {error && <p className="text-sm text-red-600">{error.message}</p>}
        {!error && (!testimonials || testimonials.length === 0) && (
          <p className="text-sm text-foreground/50">No testimonials yet.</p>
        )}
        {testimonials?.map((testimonial) => (
          <Card key={testimonial.id}>
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-semibold">
                  {testimonial.client_name}{" "}
                  {!testimonial.is_active && (
                    <span className="ml-2 rounded-full bg-surface-muted px-2 py-0.5 text-xs font-normal text-foreground/50">
                      inactive
                    </span>
                  )}
                </p>
                {(testimonial.client_title || testimonial.company) && (
                  <p className="text-xs text-foreground/50">
                    {[testimonial.client_title, testimonial.company]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                )}
                <p className="mt-1 text-sm text-foreground/70">
                  &ldquo;{testimonial.message}&rdquo;
                </p>
                <p className="mt-1 text-xs text-foreground/40">
                  Rating: {testimonial.rating ?? "—"} · Order:{" "}
                  {testimonial.display_order}
                </p>
              </div>
              <div className="flex shrink-0 gap-2">
                <Button
                  href={`/admin/testimonials/${testimonial.id}`}
                  variant="outline"
                  size="sm"
                >
                  Edit
                </Button>
                <form action={deleteTestimonial.bind(null, testimonial.id)}>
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
