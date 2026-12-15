import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { getSiteSettings } from "@/lib/site-settings";

const FALLBACK_ABOUT =
  "Asan Digital Karobar is a software company that partners with growing businesses to build modern, reliable digital products — from marketing websites to full-stack applications. We focus on fast delivery, clean engineering, and solutions that scale with you.";

const VALUES = [
  {
    title: "Quality first",
    description: "Clean, maintainable code and attention to detail in every project.",
  },
  {
    title: "Fast delivery",
    description: "A lean process that gets you to launch without cutting corners.",
  },
  {
    title: "True partnership",
    description: "We stick around after launch — support, iteration, and growth.",
  },
];

export const metadata = {
  title: "About — Asan Digital Karobar",
  description:
    "Learn about Asan Digital Karobar, a software company building modern digital products.",
};

export default async function AboutPage() {
  const settings = await getSiteSettings();
  const aboutText = settings.about_text || FALLBACK_ABOUT;
  const paragraphs = aboutText.split(/\n\s*\n/).filter(Boolean);

  return (
    <>
      <Section className="text-center">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          About Asan Digital Karobar
        </h1>
        <div className="mx-auto mt-6 max-w-2xl space-y-4 text-left text-lg text-foreground/70">
          {paragraphs.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>
      </Section>

      <Section className="bg-surface-muted">
        <div className="text-center">
          <h2 className="text-2xl font-bold sm:text-3xl">What we value</h2>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          {VALUES.map((value) => (
            <Card key={value.title}>
              <h3 className="font-semibold">{value.title}</h3>
              <p className="mt-2 text-sm text-foreground/70">{value.description}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section className="text-center">
        <h2 className="text-2xl font-bold sm:text-3xl">Want to work with us?</h2>
        <div className="mt-6">
          <Button href="/contact" size="lg">
            Contact us
          </Button>
        </div>
      </Section>
    </>
  );
}
