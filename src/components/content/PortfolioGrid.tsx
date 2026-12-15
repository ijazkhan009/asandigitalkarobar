"use client";

import { useMemo, useState } from "react";
import { ClientCard } from "@/components/content/ClientCard";
import type { ClientProject } from "@/lib/content";

export function PortfolioGrid({ clients }: { clients: ClientProject[] }) {
  const projectTypes = useMemo(() => {
    const types = new Set<string>();
    for (const client of clients) {
      if (client.project_type) types.add(client.project_type);
    }
    return Array.from(types).sort();
  }, [clients]);

  const [filter, setFilter] = useState<string | null>(null);

  const visibleClients = filter
    ? clients.filter((client) => client.project_type === filter)
    : clients;

  if (clients.length === 0) {
    return (
      <p className="text-center text-sm text-foreground/50">
        Client work will appear here once added from the admin panel.
      </p>
    );
  }

  return (
    <div>
      {projectTypes.length > 1 && (
        <div className="mb-10 flex flex-wrap justify-center gap-2">
          <button
            type="button"
            onClick={() => setFilter(null)}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
              filter === null
                ? "bg-brand-600 text-white"
                : "bg-surface-muted text-foreground/70 hover:bg-brand-50"
            }`}
          >
            All
          </button>
          {projectTypes.map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setFilter(type)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                filter === type
                  ? "bg-brand-600 text-white"
                  : "bg-surface-muted text-foreground/70 hover:bg-brand-50"
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      )}

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visibleClients.map((client) => (
          <ClientCard key={client.id} clientProject={client} />
        ))}
      </div>
    </div>
  );
}
