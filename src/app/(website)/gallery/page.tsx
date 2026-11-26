import { EmptyState } from "@/components/departments/empty-state";

const FILTERS = [
  "All",
  "Restaurant",
  "Bar & Nightclub",
  "Sauna & Steam",
  "Salon & Barbershop",
  "Car Wash",
  "Events",
  "General Venue",
];

export default function GalleryPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-16">
      <h1 className="text-4xl font-bold tracking-tight">Gallery</h1>
      <div className="mt-6 flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            disabled
            aria-disabled="true"
            title="Not yet available"
            className="rounded border border-surface-charcoal/20 px-3 py-1.5 text-sm text-surface-charcoal/50"
          >
            {f}
          </button>
        ))}
      </div>
      <EmptyState>Photographs coming soon. Call +256 774 313 967 to arrange a visit.</EmptyState>
    </main>
  );
}
