import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { ContactForm } from "@/components/content/ContactForm";
import { getSiteSettings } from "@/lib/site-settings";

export const metadata = {
  title: "Contact Us — Asan Digital Karobar",
  description: "Get in touch with Asan Digital Karobar about your next project.",
};

export default async function ContactPage() {
  const settings = await getSiteSettings();
  const hasOtherContact =
    settings.contact_email || settings.contact_phone || settings.whatsapp_number;

  return (
    <Section>
      <div className="text-center">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Contact Us
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-foreground/70">
          Tell us about your project and we&apos;ll get back to you shortly.
        </p>
      </div>

      <div className="mx-auto mt-12 grid max-w-4xl gap-8 lg:grid-cols-[1.4fr_1fr]">
        <Card>
          <ContactForm />
        </Card>

        {hasOtherContact && (
          <Card>
            <h2 className="font-semibold">Other ways to reach us</h2>
            <dl className="mt-4 space-y-3 text-sm">
              {settings.contact_email && (
                <div>
                  <dt className="text-foreground/50">Email</dt>
                  <dd>
                    <a
                      href={`mailto:${settings.contact_email}`}
                      className="text-brand-600 hover:underline"
                    >
                      {settings.contact_email}
                    </a>
                  </dd>
                </div>
              )}
              {settings.contact_phone && (
                <div>
                  <dt className="text-foreground/50">Phone</dt>
                  <dd>
                    <a
                      href={`tel:${settings.contact_phone}`}
                      className="text-brand-600 hover:underline"
                    >
                      {settings.contact_phone}
                    </a>
                  </dd>
                </div>
              )}
              {settings.whatsapp_number && (
                <div>
                  <dt className="text-foreground/50">WhatsApp</dt>
                  <dd>
                    <a
                      href={`https://wa.me/${settings.whatsapp_number.replace(/\D/g, "")}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-brand-600 hover:underline"
                    >
                      {settings.whatsapp_number}
                    </a>
                  </dd>
                </div>
              )}
            </dl>
          </Card>
        )}
      </div>
    </Section>
  );
}
