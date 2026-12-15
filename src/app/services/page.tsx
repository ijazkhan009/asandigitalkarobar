import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { ServiceCard } from "@/components/content/ServiceCard";
import { getServices } from "@/lib/content";

export const metadata = {
  title: "Services — Asan Digital Karobar",
  description: "Explore the software and digital services Asan Digital Karobar offers.",
};

export default async function ServicesPage() {
  const services = await getServices();

  return (
    <>
      <Section className="text-center">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Our Services
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-foreground/70">
          From first idea to launch and beyond — here&apos;s how we can help
          your business grow.
        </p>
      </Section>

      <Section>
        {services.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        ) : (
          <p className="text-center text-sm text-foreground/50">
            Services will appear here once added from the admin panel.
          </p>
        )}
      </Section>

      <Section className="bg-surface-muted text-center">
        <h2 className="text-2xl font-bold sm:text-3xl">
          Don&apos;t see what you need?
        </h2>
        <p className="mt-2 text-foreground/70">
          Tell us about your project — we likely can still help.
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
