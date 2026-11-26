export function ComingSoon({ title }: { title: string }) {
  return (
    <div className="rounded border border-dashed p-12 text-center text-surface-charcoal/60">
      <h1 className="text-2xl font-semibold">{title}</h1>
      <p className="mt-2">Coming in Phase 4b.</p>
    </div>
  );
}
