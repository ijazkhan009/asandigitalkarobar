import { Card } from "@/components/ui/Card";
import type { Testimonial } from "@/lib/content";

function Stars({ rating }: { rating: number | null }) {
  if (!rating) return null;
  return (
    <div className="flex gap-0.5 text-brand-500" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          viewBox="0 0 20 20"
          fill="currentColor"
          className="h-4 w-4"
          style={{ opacity: i < rating ? 1 : 0.25 }}
        >
          <path d="M10 1.5l2.6 5.27 5.82.85-4.21 4.1.99 5.78L10 14.9l-5.2 2.6.99-5.78-4.21-4.1 5.82-.85L10 1.5z" />
        </svg>
      ))}
    </div>
  );
}

export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <Card>
      <Stars rating={testimonial.rating} />
      <p className="mt-3 text-sm text-foreground/80">“{testimonial.message}”</p>
      <div className="mt-4">
        <p className="font-semibold text-sm">{testimonial.client_name}</p>
        {(testimonial.client_title || testimonial.company) && (
          <p className="text-xs text-foreground/60">
            {[testimonial.client_title, testimonial.company].filter(Boolean).join(" · ")}
          </p>
        )}
      </div>
    </Card>
  );
}
