import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

export const metadata = {
  title: "Our Products — BuizBoats",
  description:
    "Explore the software products BuizBoats builds and sells — point-of-sale systems for pharmacies, electronics, and retail, plus AI agents for businesses.",
};

const PRODUCTS = [
  {
    icon: "/images/products/pharmacy-pos.svg",
    name: "PharmacyPos",
    tagline: "A complete point-of-sale system built for pharmacies & medical stores.",
    features: [
      "Batch & expiry tracking (FEFO) — oldest stock sells first",
      "Pack & loose sale support — sell full packs or single units",
      "Fast sales, easy returns, and expiry write-off tracking",
      "Detailed reports, automatic backups, and works fully offline",
    ],
  },
  {
    icon: "/images/products/electronics-pos.svg",
    name: "POS for Electronics",
    tagline: "Point-of-sale built for electronics & gadget stores — track every unit by serial number.",
    features: [
      "Serial number / IMEI tracking for every unit sold",
      "Warranty and repair/service tracking",
      "Multi-brand, multi-category inventory management",
      "Detailed sales and stock reports",
    ],
  },
  {
    icon: "/images/products/retail-pos.svg",
    name: "POS for Retail",
    tagline: "A flexible point-of-sale system for general retail stores of any size.",
    features: [
      "Fast, barcode-based checkout",
      "Multi-category inventory with low-stock alerts",
      "Discounts, promotions, and customer loyalty",
      "Multi-user roles and permissions for your staff",
    ],
  },
  {
    icon: "/images/services/ai-agents.svg",
    name: "AI Agents for Businesses",
    tagline: "Custom AI agents that handle real work for your business — not just chat.",
    features: [
      "Automated customer support, around the clock",
      "Sales follow-ups and lead qualification",
      "Internal workflow automation",
      "Trained on your own business, not a generic script",
    ],
  },
];

export default function ProductsPage() {
  return (
    <>
      <Section className="text-center">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Our Products
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-foreground/70">
          Ready-built software products, not just custom projects — see what
          we&apos;ve already built and can bring to your business.
        </p>
      </Section>

      <Section>
        <div className="grid gap-6 sm:grid-cols-2">
          {PRODUCTS.map((product) => (
            <Card key={product.name}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={product.icon}
                alt=""
                width={56}
                height={56}
                className="h-14 w-14 rounded-xl"
              />
              <h2 className="mt-4 text-xl font-semibold">{product.name}</h2>
              <p className="mt-2 text-sm text-foreground/70">{product.tagline}</p>
              <ul className="mt-4 space-y-2">
                {product.features.map((feature) => (
                  <li key={feature} className="flex gap-2 text-sm text-foreground/70">
                    <span className="mt-0.5 text-brand-600">✓</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </Section>

      <Section className="bg-surface-muted text-center">
        <h2 className="text-2xl font-bold sm:text-3xl">
          Want a demo of any of these?
        </h2>
        <p className="mt-2 text-foreground/70">
          Tell us about your business — we&apos;ll show you how it fits.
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
