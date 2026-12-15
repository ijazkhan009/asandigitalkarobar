import { Card } from "@/components/ui/Card";
import type { ClientProject } from "@/lib/content";

export function ClientCard({ clientProject }: { clientProject: ClientProject }) {
  return (
    <Card>
      <h3 className="font-semibold">{clientProject.name}</h3>
      {clientProject.project_type && (
        <p className="mt-1 text-xs font-medium uppercase tracking-wide text-brand-600">
          {clientProject.project_type}
        </p>
      )}
      {clientProject.details && (
        <p className="mt-2 text-sm text-foreground/70">{clientProject.details}</p>
      )}
    </Card>
  );
}
