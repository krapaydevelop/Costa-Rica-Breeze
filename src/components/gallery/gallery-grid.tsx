import type { GalleryImage } from "@/lib/content/gallery";

export function GalleryGrid({ items }: { items: GalleryImage[] }) {
  if (items.length === 0) return null;
  return (
    <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((g) => (
        <li key={g.id} className="rounded border border-surface-charcoal/10 p-4">
          <p className="text-sm font-medium">{g.title ?? "Untitled"}</p>
          <p className="mt-1 text-xs text-surface-charcoal/60">{g.alt_text}</p>
        </li>
      ))}
    </ul>
  );
}
