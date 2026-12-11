import Image from "next/image";
import { getOwnerPhotos, type OwnerPhotoGroup } from "@/lib/owner-photos";

const GROUP_LABELS: Record<OwnerPhotoGroup, string> = {
  restaurant: "Restaurant and dining",
  bar: "Bar and nightlife",
  events: "Events and celebrations",
  sauna: "Sauna and wellness",
  salon: "Salon and personal care",
  carWash: "Car wash",
  trust: "Reviews",
};

export function OwnerPhotoGallery({
  group,
  title,
  excludeSrc,
}: {
  group: OwnerPhotoGroup;
  title?: string;
  excludeSrc?: string;
}) {
  const photos = getOwnerPhotos(group).filter((photo) => photo.src !== excludeSrc);
  const sections = group === "restaurant"
    ? ["Ugandan favourites", "Grills and BBQ", "Fast food and western", "More dining"]
    : [GROUP_LABELS[group]];
  if (photos.length === 0) return null;

  return (
    <section className="mx-auto max-w-7xl px-5 py-10 sm:px-8" aria-label={title ?? GROUP_LABELS[group]}>
      {sections.map((section) => {
        const sectionPhotos = group === "restaurant"
          ? photos.filter((photo) => photo.section === section)
          : photos;
        if (sectionPhotos.length === 0) return null;
        return (
          <div key={section} className="mt-6">
            <h2 className="text-2xl font-semibold text-brand-emerald">
              {title ?? section}
            </h2>
            <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {sectionPhotos.map((photo) => (
                <li key={photo.src} className="overflow-hidden rounded-lg">
                  <figure className="flex h-full flex-col">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      width={photo.width}
                      height={photo.height}
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className={
                        photo.fit === "contain"
                          ? "h-auto max-h-[540px] w-full rounded-lg bg-surface-ivory object-contain"
                          : "h-full w-full rounded-lg object-cover"
                      }
                    />
                    {photo.caption && (
                      <figcaption className="px-3 py-3 text-sm leading-5 text-surface-charcoal/80">
                        {photo.caption}
                      </figcaption>
                    )}
                  </figure>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </section>
  );
}
