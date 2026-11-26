import { EmptyState } from "@/components/departments/empty-state";

export function UpcomingEvents() {
  return (
    <section className="bg-surface-charcoal text-surface-ivory">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="text-3xl font-semibold tracking-tight">Upcoming Events</h2>
        <EmptyState>
          <span className="text-surface-ivory/70">
            No events currently scheduled. Call +256 774 313 967.
          </span>
        </EmptyState>
      </div>
    </section>
  );
}
