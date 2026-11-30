"use client";

import dynamic from "next/dynamic";

const VenueMap = dynamic(
  () => import("@/components/location/venue-map").then((module) => module.VenueMap),
  {
    ssr: false,
    loading: () => (
      <div
        role="status"
        className="flex min-h-[420px] items-center justify-center bg-surface-charcoal/10 text-surface-charcoal/70 md:min-h-[520px]"
      >
        Loading map…
      </div>
    ),
  }
);

export function LocationSection() {
  return (
    <section
      id="location"
      aria-labelledby="location-heading"
      className="bg-white py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-forest">
          Visit Costa Rica Breeze
        </p>
        <h2
          id="location-heading"
          className="mt-3 text-3xl font-semibold text-brand-emerald"
        >
          Find Us
        </h2>
        <h3 className="mt-2 text-lg font-medium text-surface-charcoal">
          Makerere Kavule, Kampala
        </h3>

        <div className="mt-8 overflow-hidden border border-surface-charcoal/10">
          <VenueMap />
        </div>

        <div className="mt-6 flex flex-col gap-5 text-sm sm:flex-row sm:items-end sm:justify-between">
          <address className="not-italic leading-6 text-surface-charcoal/80">
            Makerere Kavule
            <br />
            After Bombo Road Roundabout
            <br />
            Next to Tosha Petrol Station
            <br />
            Kampala, Uganda
          </address>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="tel:+256774313967"
              className="font-semibold text-brand-emerald underline underline-offset-4"
            >
              +256 774 313 967
            </a>
            <a
              href="https://www.google.com/maps/dir/?api=1&destination=0.344596,32.568965"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center bg-accent-gold px-5 py-3 font-semibold text-brand-emerald hover:bg-accent-amber"
            >
              Get Directions
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
