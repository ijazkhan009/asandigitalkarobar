import { requireAdminSession } from "@/lib/supabase/dal";
import { signOut } from "@/app/admin/actions";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

// Session-dependent — never instant/prerenderable (see layout.tsx).
export const instant = false;

export default async function AdminDashboardPage() {
  const user = await requireAdminSession();

  return (
    <div className="mx-auto max-w-2xl px-4 py-16">
      <h1 className="text-2xl font-bold">Admin Dashboard</h1>
      <Card className="mt-6">
        <p className="text-sm text-foreground/70">Signed in as</p>
        <p className="font-medium">{user.email}</p>
        <p className="mt-4 text-sm text-foreground/50">
          Content management (services, testimonials, clients, site settings,
          contact messages) will be added here in upcoming steps.
        </p>
        <form action={signOut} className="mt-6">
          <Button type="submit" variant="outline">
            Sign out
          </Button>
        </form>
      </Card>
    </div>
  );
}
