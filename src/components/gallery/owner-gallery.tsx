"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { OWNER_PHOTOS } from "@/lib/owner-photos";
import { trackEvent, type GalleryCategory } from "@/lib/analytics/events";

const filters = [
  ["All Photos", "all"], ["Restaurant", "restaurant"], ["Food & Dining", "food"],
  ["Bar & Nightlife", "bar"], ["Sauna & Wellness", "sauna"], ["Salon & Barber", "salon"],
  ["Car Wash", "carWash"], ["Events", "events"], ["Venue & Facilities", "venue"],
] as const;

export function OwnerGallery() {
  const [category, setCategory] = useState<GalleryCategory>("all");
  const [selected, setSelected] = useState<number | null>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const touchX = useRef<number | null>(null);
  const photos = useMemo(() => OWNER_PHOTOS.filter((photo) => photo.group !== "trust"), []);
  const visible = useMemo(() => photos.filter((photo) => {
    if (category === "all") return true;
    if (category === "food") return photo.group === "restaurant" && Boolean(photo.section);
    if (category === "restaurant") return photo.group === "restaurant";
    if (category === "venue") return !photo.section && ["sauna", "salon", "carWash", "bar"].includes(photo.group);
    return photo.group === category;
  }), [category, photos]);

  useEffect(() => {
    if (selected === null) { opener.current?.focus(); return; }
    closeRef.current?.focus();
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setSelected(null);
      if (event.key === "ArrowRight") setSelected((i) => i === null ? null : (i + 1) % visible.length);
      if (event.key === "ArrowLeft") setSelected((i) => i === null ? null : (i - 1 + visible.length) % visible.length);
      if (event.key === "Tab") {
        const controls = dialogRef.current?.querySelectorAll<HTMLElement>("button:not([disabled])");
        if (!controls?.length) return;
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selected, visible.length]);

  return <section className="mt-6" aria-label="Photo gallery">
    <div className="flex flex-wrap gap-2" role="group" aria-label="Filter photos by category">
      {filters.map(([label, key]) => <button key={key} type="button" aria-pressed={category === key} onClick={() => { if (category !== key) trackEvent("gallery_filter", { category: key }); setCategory(key); setSelected(null); }} className={`min-h-11 rounded border px-3 py-2 text-sm ${category === key ? "border-brand-emerald bg-brand-emerald text-white" : "border-surface-charcoal/20 text-surface-charcoal hover:border-brand-emerald"}`}>{label}</button>)}
    </div>
    <p className="sr-only" aria-live="polite">Showing {visible.length} photos.</p>
    {visible.length ? <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{visible.map((photo, index) => <li key={photo.src} className="overflow-hidden rounded-lg bg-white">
      <button type="button" aria-label={`Open photo: ${photo.alt}`} ref={(node) => { if (selected === index) opener.current = node; }} onClick={(event) => { opener.current = event.currentTarget; trackEvent("gallery_open", { category }); setSelected(index); }} className="block w-full text-left focus-visible:outline focus-visible:outline-4 focus-visible:outline-brand-emerald">
        <Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw" className="aspect-[4/3] w-full object-cover" />
        {photo.caption && <span className="block p-3 text-sm">{photo.caption}</span>}
      </button>
    </li>)}</ul> : <p className="mt-8 text-surface-charcoal/70">No photos are currently listed in this category.</p>}
    {selected !== null && visible[selected] && <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4" role="dialog" aria-modal="true" aria-label="Photo viewer" onClick={() => setSelected(null)}>
      <div ref={dialogRef} className="flex max-h-full w-full max-w-6xl flex-col items-center" onClick={(event) => event.stopPropagation()}>
        <button ref={closeRef} type="button" onClick={() => setSelected(null)} className="mb-3 min-h-11 self-end rounded bg-white px-4 font-semibold text-black">Close photo</button>
        <Image src={visible[selected].src} alt={visible[selected].alt} width={visible[selected].width} height={visible[selected].height} className="max-h-[75vh] w-auto max-w-full object-contain" onTouchStart={(event) => { touchX.current = event.touches[0]?.clientX ?? null; }} onTouchEnd={(event) => { const x = event.changedTouches[0]?.clientX; if (x !== undefined && touchX.current !== null && Math.abs(x-touchX.current)>48) setSelected((i) => i === null ? null : (i + (x < touchX.current! ? 1 : visible.length - 1)) % visible.length); touchX.current = null; }} />
        <p className="mt-3 text-center text-white">{visible[selected].alt}</p>
        <div className="mt-4 flex gap-3"><button type="button" onClick={() => setSelected((i) => i === null ? null : (i - 1 + visible.length) % visible.length)} className="min-h-11 rounded bg-white px-4 font-semibold text-black">Previous</button><button type="button" onClick={() => setSelected((i) => i === null ? null : (i + 1) % visible.length)} className="min-h-11 rounded bg-white px-4 font-semibold text-black">Next</button></div>
      </div>
    </div>}
  </section>;
}
