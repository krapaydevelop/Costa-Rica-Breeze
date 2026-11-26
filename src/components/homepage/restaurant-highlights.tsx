import { EmptyState } from "@/components/departments/empty-state";

export function RestaurantHighlights() {
  return (
    <section className="bg-surface-ivory">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="text-3xl font-semibold tracking-tight">Restaurant Highlights</h2>
        <EmptyState>
          Signature dishes will appear here soon. Call +256 774 313 967 to ask about
          today&apos;s specials.
        </EmptyState>
      </div>
    </section>
  );
}
