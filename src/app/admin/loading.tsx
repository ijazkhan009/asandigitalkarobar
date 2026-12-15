export default function AdminLoading() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-16">
      <div className="h-6 w-40 animate-pulse rounded bg-surface-muted" />
      <div className="mt-6 h-24 animate-pulse rounded-xl bg-surface-muted" />
      <div className="mt-4 h-24 animate-pulse rounded-xl bg-surface-muted" />
    </div>
  );
}
