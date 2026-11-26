import { EmptyState } from "@/components/departments/empty-state";
import Link from "next/link";

export function GalleryPreview() {
  return (
    <section className="bg-surface-ivory">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="text-3xl font-semibold tracking-tight">Gallery</h2>
        <EmptyState>Photographs coming soon. Call +256 774 313 967 to arrange a visit.</EmptyState>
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
