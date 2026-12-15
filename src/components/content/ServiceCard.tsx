import { Card } from "@/components/ui/Card";
import type { Service } from "@/lib/content";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <Card>
      <h3 className="font-semibold text-lg">{service.title}</h3>
      <p className="mt-2 text-sm text-foreground/70">{service.description}</p>
    </Card>
  );
}
