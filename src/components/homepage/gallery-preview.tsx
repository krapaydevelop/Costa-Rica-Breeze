import { EmptyState } from "@/components/departments/empty-state";
import { BUSINESS } from "@/lib/site-settings";
import { getGalleryImages } from "@/lib/content/gallery";
import { GalleryGrid } from "@/components/gallery/gallery-grid";
import Link from "next/link";

export async function GalleryPreview() {
  const items = (await getGalleryImages()).slice(0, 3);
  return (
    <section className="bg-surface-ivory">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="text-3xl font-semibold tracking-tight">Gallery</h2>
        {items.length === 0 ? (
          <EmptyState>Photographs coming soon. Call {BUSINESS.phoneDisplay} to arrange a visit.</EmptyState>
        ) : (
          <GalleryGrid items={items} />
        )}
        <Link
          href="/gallery"
          className="inline-block text-sm font-medium text-brand-emerald hover:text-brand-forest"
        >
          See all in Gallery →
        </Link>
      </div>
    </section>
  );
}
