export const dynamic = "force-dynamic";
import { EmptyState } from "@/components/departments/empty-state";
import { getGalleryImages } from "@/lib/content/gallery";
import { GalleryGrid } from "@/components/gallery/gallery-grid";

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

export default async function GalleryPage() {
  const images = await getGalleryImages();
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
      {images.length === 0 ? (
        <EmptyState>Photographs coming soon. Call +256 774 313 967 to arrange a visit.</EmptyState>
      ) : (
        <GalleryGrid items={images} />
      )}
    </main>
  );
}
