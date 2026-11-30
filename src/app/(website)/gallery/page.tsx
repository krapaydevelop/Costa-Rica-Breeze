export const dynamic = "force-dynamic";
import Image from "next/image";
import { getGalleryImages } from "@/lib/content/gallery";
import { GalleryGrid } from "@/components/gallery/gallery-grid";
import { OWNER_PHOTOS } from "@/lib/owner-photos";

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
          <h2 className="text-2xl font-semibold tracking-tight mb-4">Photos by experience</h2>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {OWNER_PHOTOS.map((photo) => (
              <li key={photo.src} className="overflow-hidden rounded-lg">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="h-full w-full rounded-lg object-cover"
                />
              </li>
            ))}
          </ul>
        </section>
      ) : (
        <GalleryGrid items={images} />
      )}
    </main>
  );
}
