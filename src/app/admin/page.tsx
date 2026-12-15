import { requireAdminSession } from "@/lib/supabase/dal";
import { signOut } from "@/app/admin/actions";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

// Session-dependent — never instant/prerenderable (see layout.tsx).
export const instant = false;

const SECTIONS = [
  {
    href: "/admin/services",
    title: "Services",
    description: "Manage the services shown on the site.",
  },
  {
    href: "/admin/testimonials",
    title: "Testimonials",
    description: "Manage client testimonials and ratings.",
  },
  {
    href: "/admin/clients",
    title: "Clients & Projects",
    description: "Manage the clients and projects shown on the portfolio.",
  },
  {
    href: "/admin/settings",
    title: "Site Settings",
    description: "Edit the about text, contact info, and social links.",
  },
  {
    href: "/admin/messages",
    title: "Contact Messages",
    description: "Read and manage messages submitted from the Contact Us form.",
  },
];

export default async function AdminDashboardPage() {
  const user = await requireAdminSession();

  return (
    <div className="mx-auto max-w-2xl px-4 py-16">
      <h1 className="text-2xl font-bold">Admin Dashboard</h1>
      <Card className="mt-6">
        <p className="text-sm text-foreground/70">Signed in as</p>
        <p className="font-medium">{user.email}</p>
        <form action={signOut} className="mt-6">
          <Button type="submit" variant="outline">
            Sign out
          </Button>
        </form>
      </Card>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {SECTIONS.map((section) => (
          <Card key={section.href}>
            <h2 className="font-semibold">{section.title}</h2>
            <p className="mt-1 text-sm text-foreground/70">{section.description}</p>
            <div className="mt-4">
              <Button href={section.href} variant="secondary" size="sm">
                Manage
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
