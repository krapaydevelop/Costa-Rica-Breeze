import Image from "next/image";
import { UPDATE_MEDIA } from "@/lib/updates/media-catalog";

export function MediaGallery() {
  return (
    <section aria-labelledby="designed-artwork" className="mt-16 border-t border-brand-forest/15 pt-10">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-forest">From the archive</p>
      <h2 id="designed-artwork" className="mt-2 text-3xl font-semibold text-brand-emerald">Posters &amp; designed artwork</h2>
      <p className="mt-3 max-w-3xl text-sm leading-6 text-surface-charcoal/70">A selection of promotional artwork already in the Costa Rica Breeze project. Older posters are marked as archived because their printed dates or contact details may be out of date. Open any design to view it at full size.</p>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {UPDATE_MEDIA.map((item) => (
          <article key={item.src} className="overflow-hidden border border-surface-charcoal/10 bg-white shadow-sm">
            <a href={item.src} target="_blank" rel="noreferrer" aria-label={`Open full-size poster: ${item.title}`} className="group block focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-accent-gold">
              <div className="relative flex aspect-[4/5] items-center justify-center bg-brand-forest/5 p-2">
                <Image src={item.src} alt={item.alt} fill unoptimized sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-contain" loading="lazy" />
                <span className="sr-only">Open full-size image</span>
              </div>
            </a>
            <div className="p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-wider text-brand-forest"><span>{item.category}</span>{item.archived && <span className="rounded-full border border-accent-gold/60 px-2 py-1 text-[10px] text-brand-emerald">Archived artwork</span>}</div>
              <h3 className="mt-3 text-lg font-semibold leading-snug text-brand-emerald">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-surface-charcoal/75">{item.caption}</p>
            </div>
          </article>
        ))}
      </div>
      <p className="mt-6 text-xs leading-5 text-surface-charcoal/60">No slide deck files or slide-sequence assets are present in the repository media inventory. The gallery includes five distinct designed posters; JPG/WebP duplicates are represented once.</p>
    </section>
  );
}
