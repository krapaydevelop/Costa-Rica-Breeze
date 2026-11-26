export function EmptyState({ children }: { children: React.ReactNode }) {
  return (
    <div className="my-8 rounded border border-dashed border-surface-charcoal/30 p-6 text-center text-surface-charcoal/70">
      {children}
    </div>
  );
}
