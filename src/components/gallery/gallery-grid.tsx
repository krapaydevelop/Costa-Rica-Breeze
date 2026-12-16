"use client";

import Image from "next/image";
import type { MouseEvent } from "react";
import type { GalleryImage } from "@/lib/content/gallery";

const FILTERS = [
  { label: "All", slug: "all" },
  { label: "Restaurant", slug: "restaurant" },
  { label: "Bar & Nightclub", slug: "bar-nightclub" },
  { label: "Sauna & Steam", slug: "sauna-steam" },
  { label: "Salon & Barbershop", slug: "salon-barbershop" },
  { label: "Car Wash", slug: "car-wash" },
  { label: "Events", slug: "events" },
];

function applyFilter(event: MouseEvent<HTMLButtonElement>) {
  const button = event.currentTarget;
  const gallery = button.closest("[data-gallery]");
  if (!gallery) return;
  const slug = button.dataset.filter;
  gallery.querySelectorAll<HTMLButtonElement>("[data-filter]").forEach((filter) => {
    filter.setAttribute("aria-pressed", String(filter === button));
  });
  gallery.querySelectorAll<HTMLElement>("[data-gallery-photo]").forEach((photo) => {
    photo.hidden = slug !== "all" && photo.dataset.galleryPhoto !== slug;
  });
}

export function GalleryGrid({ items }: { items: GalleryImage[] }) {
  if (items.length === 0) return null;

  return (
    <section className="mt-6" aria-label="Photo gallery" data-gallery>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter photos by experience">
        {FILTERS.map((filter) => (
          <button
            key={filter.slug}
            type="button"
            data-filter={filter.slug}
            aria-pressed={filter.slug === "all"}
            onClick={applyFilter}
            className={`rounded border px-3 py-1.5 text-sm transition-colors ${
              filter.slug === "all"
                ? "border-brand-emerald bg-brand-emerald text-white"
                : "border-surface-charcoal/20 text-surface-charcoal hover:border-brand-emerald hover:text-brand-emerald"
            }`}
          >
            {filter.label}
          </button>
        ))}
      </div>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <li
            key={item.id}
            data-gallery-photo={item.department?.slug ?? "general"}
            className="overflow-hidden rounded-lg bg-white"
          >
            {item.image_url && (
              <div className="relative aspect-[4/3]">
                <Image
                  src={item.image_url}
                  alt={item.alt_text ?? ""}
                  fill
                  unoptimized
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover"
                />
              </div>
            )}
            {(item.title || item.description || item.alt_text) && (
              <div className="px-3 py-3">
                {item.title && <p className="text-sm font-medium">{item.title}</p>}
                {item.description && <p className="mt-1 text-sm text-surface-charcoal/70">{item.description}</p>}
              </div>
            )}
          </li>
        ))}
      </ul>
      <p className="sr-only" aria-live="polite">Filter the gallery by experience category.</p>
    </section>
  );
}
