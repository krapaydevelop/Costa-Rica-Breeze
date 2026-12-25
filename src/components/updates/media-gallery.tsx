import Image from "next/image";
import { UPDATE_DOWNLOADS, UPDATE_MEDIA, UPDATE_SLIDE_COUNT, UPDATE_SLIDE_DECKS } from "@/lib/updates/media-catalog";
import { SlideDeckViewer } from "@/components/updates/slide-deck-viewer";

export function MediaGallery() {
  return (
    <section aria-labelledby="designed-artwork" className="mt-16 border-t border-brand-forest/15 pt-10">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-forest">From the archive</p>
      <h2 id="designed-artwork" className="mt-2 text-3xl font-semibold text-brand-emerald">Posters &amp; presentations</h2>
      <p className="mt-3 max-w-3xl text-sm leading-6 text-surface-charcoal/70">
        Browse {UPDATE_MEDIA.length} supplied poster and menu designs, then step through all {UPDATE_SLIDE_COUNT} massage slides. Archived artwork is preserved as supplied; verify dates, offers and printed contacts before reusing it.
      </p>

      <div className="mt-8 flex flex-wrap gap-2" aria-label="Artwork categories">
        {Array.from(new Set(UPDATE_MEDIA.map((item) => item.category))).map((category) => (
          <span key={category} className="rounded-full border border-brand-forest/15 px-3 py-1 text-xs font-semibold text-brand-emerald">
            {category}
          </span>
        ))}
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {UPDATE_MEDIA.map((item) => (
          <article key={item.src} className="overflow-hidden border border-surface-charcoal/10 bg-white shadow-sm">
            <a href={item.src} target="_blank" rel="noreferrer" aria-label={"Open full-size poster: " + item.title} className="group block focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-accent-gold">
              <div className="relative flex aspect-[4/5] items-center justify-center bg-brand-forest/5 p-2">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  quality={90}
                  className="object-contain"
                  loading="lazy"
                />
                <span className="sr-only">Open full-size image in a new tab</span>
              </div>
            </a>
            <div className="p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-wider text-brand-forest">
                <span>{item.category}</span>
                {item.archived && <span className="rounded-full border border-accent-gold/60 px-2 py-1 text-[10px] text-brand-emerald">Archived artwork</span>}
              </div>
              <h3 className="mt-3 text-lg font-semibold leading-snug text-brand-emerald">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-surface-charcoal/75">{item.caption}</p>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-16 border-t border-brand-forest/15 pt-10">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-forest">Slide viewers</p>
        <h3 className="mt-2 text-3xl font-semibold text-brand-emerald">Massage treatment slides</h3>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-surface-charcoal/70">
          Use the previous and next controls or slide thumbnails to inspect each design at its original proportions. The full-size artwork opens directly from the slide.
        </p>
        <div className="mt-8 space-y-12">
          {UPDATE_SLIDE_DECKS.map((deck) => <SlideDeckViewer key={deck.id} deck={deck} />)}
        </div>
      </div>

      <div className="mt-16 border-t border-brand-forest/15 pt-10">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-forest">Source files</p>
        <h3 className="mt-2 text-2xl font-semibold text-brand-emerald">Download the supplied designs</h3>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {UPDATE_DOWNLOADS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              download
              className="flex min-h-28 items-start justify-between gap-4 border border-brand-forest/15 bg-white p-5 transition-colors hover:border-accent-gold focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-accent-gold"
            >
              <span>
                <span className="block text-base font-semibold text-brand-emerald">{item.title}</span>
                <span className="mt-2 block text-sm leading-6 text-surface-charcoal/70">{item.description}</span>
              </span>
              <span className="shrink-0 rounded-full bg-brand-forest/5 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-brand-forest">{item.format}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
