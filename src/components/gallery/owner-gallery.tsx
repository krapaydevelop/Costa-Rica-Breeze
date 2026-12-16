"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { OWNER_PHOTOS, type OwnerPhotoGroup } from "@/lib/owner-photos";

const FILTERS: { label: string; group?: OwnerPhotoGroup }[] = [
  { label: "All" },
  { label: "Restaurant", group: "restaurant" },
  { label: "Bar & Nightclub", group: "bar" },
  { label: "Sauna & Steam", group: "sauna" },
  { label: "Salon & Barbershop", group: "salon" },
  { label: "Car Wash", group: "carWash" },
  { label: "Events", group: "events" },
];
const GROUP_ORDER: OwnerPhotoGroup[] = ["restaurant", "bar", "sauna", "salon", "carWash", "events"];

export function OwnerGallery() {
  const [active, setActive] = useState<string>("All");
  const photos = useMemo(() => {
    const selected = FILTERS.find((filter) => filter.label === active);
    const galleryPhotos = OWNER_PHOTOS.filter((photo) => photo.group !== "trust");
    if (selected?.group) return galleryPhotos.filter((photo) => photo.group === selected.group);
    return GROUP_ORDER.flatMap((group) => galleryPhotos.filter((photo) => photo.group === group));
  }, [active]);

  return (
    <section className="mt-6" aria-label="Photo gallery">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter photos by experience">
        {FILTERS.map((filter) => (
          <button
            key={filter.label}
            type="button"
            aria-pressed={active === filter.label}
            onClick={() => setActive(filter.label)}
            className={`rounded border px-3 py-1.5 text-sm transition-colors ${
              active === filter.label
                ? "border-brand-emerald bg-brand-emerald text-white"
                : "border-surface-charcoal/20 text-surface-charcoal hover:border-brand-emerald hover:text-brand-emerald"
            }`}
          >
            {filter.label}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">Showing {photos.length} photos for {active}</p>
      {photos.length === 0 ? (
        <p className="mt-8 text-surface-charcoal/70">Photos for this experience are coming soon.</p>
      ) : (
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {photos.map((photo) => (
            <li key={photo.src} className="overflow-hidden rounded-lg bg-white">
              <Image
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="h-full max-h-[540px] w-full rounded-lg object-cover"
              />
              {photo.caption && (
                <p className="px-3 py-3 text-sm leading-5 text-surface-charcoal/80">{photo.caption}</p>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
