import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export default function Home() {
  return (
    <Section className="text-center">
      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
        Design system preview
      </h1>
      <p className="mx-auto mt-4 max-w-xl text-foreground/70">
        This placeholder page exists only to verify the shared layout, colors,
        and base components. The real homepage is built in the next step.
      </p>

      <div className="mt-8 flex justify-center gap-3">
        <Button href="/contact">Primary button</Button>
        <Button href="/contact" variant="secondary">
          Secondary
        </Button>
        <Button href="/contact" variant="outline">
          Outline
        </Button>
      </div>

      <Card className="mx-auto mt-10 max-w-sm text-left">
        <h2 className="font-semibold">Sample card</h2>
        <p className="mt-2 text-sm text-foreground/70">
          Base building block used across Services, Testimonials, and
          Portfolio sections.
        </p>
      </Card>
    </Section>
  );
}
