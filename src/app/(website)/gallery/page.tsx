export const dynamic = "force-dynamic";
import Image from "next/image";
import { getGalleryImages } from "@/lib/content/gallery";
import { GalleryGrid } from "@/components/gallery/gallery-grid";
import { PLACEHOLDER_IMAGES } from "@/lib/images";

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
        <section className="mt-8">
          <h2 className="text-2xl font-semibold tracking-tight mb-4">Gallery (placeholder)</h2>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[PLACEHOLDER_IMAGES.gallery1, PLACEHOLDER_IMAGES.gallery2, PLACEHOLDER_IMAGES.gallery3].map(
              (src, i) => (
                <li key={i} className="rounded border border-surface-charcoal/10 overflow-hidden">
                  <Image
                    src={src}
                    alt={`[placeholder] Gallery image ${i + 1}`}
                    width={600}
                    height={400}
                    className="w-full h-auto object-cover"
                  />
                </li>
              )
            )}
          </ul>
          <p className="mt-4 text-sm text-surface-charcoal/60">
            Photographs coming soon. Call +256 774 313 967 to arrange a visit.
          </p>
        </section>
      ) : (
        <GalleryGrid items={images} />
      )}
    </main>
  );
}
