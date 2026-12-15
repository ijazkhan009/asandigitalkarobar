import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { TestimonialCard } from "@/components/content/TestimonialCard";
import { getTestimonials } from "@/lib/content";

export const metadata = {
  title: "Testimonials — Asan Digital Karobar",
  description: "What clients say about working with Asan Digital Karobar.",
};

export default async function TestimonialsPage() {
  const testimonials = await getTestimonials();

  return (
    <>
      <Section className="text-center">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          What Clients Say
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-foreground/70">
          Feedback from the businesses we&apos;ve worked with.
        </p>
      </Section>

      <Section>
        {testimonials.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} />
            ))}
          </div>
        ) : (
          <p className="text-center text-sm text-foreground/50">
            Testimonials will appear here once added from the admin panel.
          </p>
        )}
      </Section>

      <Section className="bg-surface-muted text-center">
        <h2 className="text-2xl font-bold sm:text-3xl">
          Ready to be our next happy client?
        </h2>
        <div className="mt-6">
          <Button href="/contact" size="lg">
            Contact us
          </Button>
        </div>
      </Section>
    </>
  );
}
