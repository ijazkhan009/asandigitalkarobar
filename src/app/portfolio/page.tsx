import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { PortfolioGrid } from "@/components/content/PortfolioGrid";
import { getClients } from "@/lib/content";

export const metadata = {
  title: "Portfolio — Asan Digital Karobar",
  description: "See the clients and projects Asan Digital Karobar has delivered.",
};

export default async function PortfolioPage() {
  const clients = await getClients();

  return (
    <>
      <Section className="text-center">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Our Portfolio
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-foreground/70">
          A look at the businesses we&apos;ve partnered with and the projects
          we&apos;ve delivered.
        </p>
      </Section>

      <Section>
        <PortfolioGrid clients={clients} />
      </Section>

      <Section className="bg-surface-muted text-center">
        <h2 className="text-2xl font-bold sm:text-3xl">
          Want to be our next success story?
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
