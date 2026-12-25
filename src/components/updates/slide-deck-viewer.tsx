"use client";

import Image from "next/image";
import { useState } from "react";
import type { SlideDeck } from "@/lib/updates/media-catalog";

export function SlideDeckViewer({ deck }: { deck: SlideDeck }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const slide = deck.slides[activeIndex];

  if (!slide) return null;

  const aspectClass = deck.format === "Portrait" ? "aspect-[9/16]" : "aspect-square";
  const previous = () => setActiveIndex((index) => Math.max(0, index - 1));
  const next = () => setActiveIndex((index) => Math.min(deck.slides.length - 1, index + 1));

  return (
    <section aria-labelledby={deck.id + "-heading"} className="border border-brand-forest/15 bg-white p-4 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h4 id={deck.id + "-heading"} className="text-xl font-semibold text-brand-emerald">{deck.title}</h4>
          <p className="mt-1 text-sm leading-6 text-surface-charcoal/70">{deck.caption}</p>
        </div>
        <span className="shrink-0 rounded-full bg-brand-forest/5 px-3 py-1 text-xs font-semibold text-brand-forest">{deck.slides.length} slides · {deck.format}</span>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center">
        <a
          href={slide.src}
          target="_blank"
          rel="noreferrer"
          aria-label={"Open full-size slide: " + slide.title}
          className={"relative mx-auto block w-full max-w-xl overflow-hidden bg-brand-forest/5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-accent-gold " + aspectClass}
        >
          <Image
            key={slide.src}
            src={slide.src}
            alt={slide.alt}
            fill
            sizes="(max-width: 1024px) 100vw, 45vw"
            quality={92}
            className="object-contain"
            priority={activeIndex === 0}
          />
        </a>

        <div className="flex min-h-full flex-col justify-center">
          <p aria-live="polite" className="text-xs font-bold uppercase tracking-[0.16em] text-brand-forest">
            Slide {activeIndex + 1} of {deck.slides.length}
          </p>
          <h5 className="mt-3 text-2xl font-semibold text-brand-emerald">{slide.title}</h5>
          <p className="mt-3 text-sm leading-6 text-surface-charcoal/75">{slide.caption}</p>
          <div className="mt-6 flex gap-3">
            <button
              type="button"
              onClick={previous}
              disabled={activeIndex === 0}
              className="min-h-11 border border-brand-forest px-4 py-2 text-sm font-semibold text-brand-forest transition-colors hover:bg-brand-forest hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
            >
              Previous slide
            </button>
            <button
              type="button"
              onClick={next}
              disabled={activeIndex === deck.slides.length - 1}
              className="min-h-11 bg-brand-forest px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-emerald disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next slide
            </button>
          </div>
        </div>
      </div>

      <div className="mt-6 flex gap-3 overflow-x-auto pb-2" aria-label={deck.title + " slide selector"}>
        {deck.slides.map((item, index) => (
          <button
            key={item.src}
            type="button"
            onClick={() => setActiveIndex(index)}
            aria-label={"View slide " + (index + 1) + ": " + item.title}
            aria-pressed={index === activeIndex}
            className={"relative h-20 w-14 shrink-0 overflow-hidden bg-brand-forest/5 ring-offset-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold " + (deck.format === "Square" ? "aspect-square w-20" : "aspect-[9/16]")}
          >
            <Image
              src={item.src}
              alt=""
              fill
              sizes="80px"
              quality={70}
              className="object-contain"
            />
          </button>
        ))}
      </div>
    </section>
  );
}
