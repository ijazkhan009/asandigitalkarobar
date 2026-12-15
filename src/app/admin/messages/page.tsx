import Link from "next/link";
import { requireAdminSession } from "@/lib/supabase/dal";
import { createClient } from "@/lib/supabase/server";
import { markMessageStatus, deleteMessage } from "@/app/admin/messages/actions";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export const instant = false;

const FILTERS = [
  { value: "all", label: "All" },
  { value: "new", label: "New" },
  { value: "read", label: "Read" },
  { value: "archived", label: "Archived" },
] as const;

const STATUS_STYLES: Record<string, string> = {
  new: "bg-brand-100 text-brand-700",
  read: "bg-surface-muted text-foreground/60",
  archived: "bg-surface-muted text-foreground/40",
};

export default async function AdminMessagesPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  await requireAdminSession();
  const { status } = await searchParams;
  const activeFilter = FILTERS.some((f) => f.value === status) ? status! : "all";

  const supabase = await createClient();
  let query = supabase
    .from("contact_messages")
    .select("id, name, email, phone, message, status, created_at")
    .order("created_at", { ascending: false });
  if (activeFilter !== "all") query = query.eq("status", activeFilter);
  const { data: messages, error } = await query;

  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Contact Messages</h1>
        <Link href="/admin" className="text-sm text-brand-600 hover:underline">
          ← Back to dashboard
        </Link>
      </div>

      <div className="mt-4 flex gap-2">
        {FILTERS.map((f) => (
          <Link
            key={f.value}
            href={f.value === "all" ? "/admin/messages" : `/admin/messages?status=${f.value}`}
            className={`rounded-full px-3 py-1 text-sm ${
              activeFilter === f.value
                ? "bg-brand-600 text-white"
                : "bg-surface-muted text-foreground/70 hover:bg-surface"
            }`}
          >
            {f.label}
          </Link>
        ))}
      </div>

      <div className="mt-6 space-y-4">
        {error && <p className="text-sm text-red-600">{error.message}</p>}
        {!error && (!messages || messages.length === 0) && (
          <p className="text-sm text-foreground/50">No messages here.</p>
        )}
        {messages?.map((msg) => (
          <Card key={msg.id}>
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-semibold">
                  {msg.name}{" "}
                  <span
                    className={`ml-2 rounded-full px-2 py-0.5 text-xs font-normal ${STATUS_STYLES[msg.status]}`}
                  >
                    {msg.status}
                  </span>
                </p>
                <p className="mt-1 text-sm text-foreground/70">
                  {msg.email}
                  {msg.phone ? ` · ${msg.phone}` : ""}
                </p>
                <p className="mt-2 whitespace-pre-wrap text-sm">{msg.message}</p>
                <p className="mt-2 text-xs text-foreground/40">
                  {new Date(msg.created_at).toLocaleString()}
                </p>
              </div>
              <div className="flex shrink-0 flex-col gap-2">
                {msg.status !== "read" && (
                  <form action={markMessageStatus.bind(null, msg.id, "read")}>
                    <Button type="submit" variant="outline" size="sm">
                      Mark read
                    </Button>
                  </form>
                )}
                {msg.status !== "archived" && (
                  <form action={markMessageStatus.bind(null, msg.id, "archived")}>
                    <Button type="submit" variant="outline" size="sm">
                      Archive
                    </Button>
                  </form>
                )}
                <form action={deleteMessage.bind(null, msg.id)}>
                  <Button type="submit" variant="outline" size="sm">
                    Delete
                  </Button>
                </form>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
