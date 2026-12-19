import { Card } from "@/components/ui/Card";
import type { Service } from "@/lib/content";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <Card>
      {service.icon_url && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={service.icon_url}
          alt=""
          width={56}
          height={56}
          className="h-14 w-14 rounded-xl"
        />
      )}
      <h3 className="mt-4 font-semibold text-lg">{service.title}</h3>
      <p className="mt-2 text-sm text-foreground/70">{service.description}</p>
    </Card>
  );
}
