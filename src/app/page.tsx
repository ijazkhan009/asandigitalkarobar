import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { ServiceCard } from "@/components/content/ServiceCard";
import { TestimonialCard } from "@/components/content/TestimonialCard";
import { ClientCard } from "@/components/content/ClientCard";
import { getServices, getTestimonials, getClients } from "@/lib/content";

export default async function Home() {
  const [services, testimonials, clients] = await Promise.all([
    getServices(6),
    getTestimonials(3),
    getClients(6),
  ]);

  return (
    <>
      {/* Hero */}
      <Section className="text-center">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Software that moves your business forward
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-foreground/70">
          Asan Digital Karobar builds modern websites, software, and digital products
          for growing businesses — fast to launch, built to last.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Button href="/contact" size="lg">
            Get in touch
          </Button>
          <Button href="/services" variant="outline" size="lg">
            Our services
          </Button>
        </div>
      </Section>

      {/* Services preview */}
      <Section className="bg-surface-muted">
        <div className="text-center">
          <h2 className="text-2xl font-bold sm:text-3xl">What we do</h2>
          <p className="mt-2 text-foreground/70">
            A snapshot of the services we offer.
          </p>
        </div>

        {services.length > 0 ? (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        ) : (
          <p className="mt-10 text-center text-sm text-foreground/50">
            Services will appear here once added from the admin panel.
          </p>
        )}

        <div className="mt-10 text-center">
          <Button href="/services" variant="secondary">
            View all services
          </Button>
        </div>
      </Section>

      {/* Testimonials preview */}
      <Section>
        <div className="text-center">
          <h2 className="text-2xl font-bold sm:text-3xl">What clients say</h2>
        </div>

        {testimonials.length > 0 ? (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} />
            ))}
          </div>
        ) : (
          <p className="mt-10 text-center text-sm text-foreground/50">
            Testimonials will appear here once added from the admin panel.
          </p>
        )}
      </Section>

      {/* Clients / portfolio preview */}
      <Section className="bg-surface-muted">
        <div className="text-center">
          <h2 className="text-2xl font-bold sm:text-3xl">Who we&apos;ve worked with</h2>
        </div>

        {clients.length > 0 ? (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {clients.map((clientProject) => (
              <ClientCard key={clientProject.id} clientProject={clientProject} />
            ))}
          </div>
        ) : (
          <p className="mt-10 text-center text-sm text-foreground/50">
            Client work will appear here once added from the admin panel.
          </p>
        )}

        <div className="mt-10 text-center">
          <Button href="/portfolio" variant="secondary">
            View full portfolio
          </Button>
        </div>
      </Section>

      {/* CTA */}
      <Section className="text-center">
        <h2 className="text-2xl font-bold sm:text-3xl">
          Have a project in mind?
        </h2>
        <p className="mt-2 text-foreground/70">
          Let&apos;s talk about what you&apos;re building.
        </p>
        <div className="mt-6">
          <Button href="/contact" size="lg">
            Contact us
          </Button>
        </div>
      </Section>
    </>
  );
}
