import { BUSINESS } from "@/lib/site-settings";
import { CallLink, DirectionsLink } from "@/components/analytics/tracked-links";

const GOOGLE_MAPS_LISTING = "https://maps.app.goo.gl/FnsnfMLjBdUXVHpg7";
const GOOGLE_MAPS_EMBED =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d63836.14142983001!2d32.52568711426622!3d0.31286044800438767!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x177dbb4a129be98b%3A0xddf33a0a2aa740e1!2sCosta%20Rica%20Breeze%20Restaurant%20%26%20Bar!5e0!3m2!1sen!2sug!4v1796980451521!5m2!1sen!2sug";
const GOOGLE_MAPS_DIRECTIONS =
  "https://www.google.com/maps/dir/?api=1&destination=0.3444968%2C32.5690576";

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
          Find Us in Makerere Kavule, Kampala
        </h2>
        <p className="mt-2 max-w-2xl text-base leading-7 text-surface-charcoal/80">
          Use the Google Maps listing to view Costa Rica Breeze Leisure Restaurant &amp; Bar
          or get directions to Bombo Road, next to Tosha Petrol Station.
        </p>

        <div className="mt-8 overflow-hidden border border-surface-charcoal/10 bg-surface-ivory">
          <iframe
            title="Google Maps listing for Costa Rica Breeze Restaurant & Bar in Makerere Kavule, Kampala"
            src={GOOGLE_MAPS_EMBED}
            loading="lazy"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            className="block h-[320px] w-full border-0 sm:h-[400px] md:h-[480px]"
          />
        </div>

        <div className="mt-6 flex flex-col gap-5 text-sm sm:flex-row sm:items-end sm:justify-between">
          <address className="not-italic leading-6 text-surface-charcoal/80">{BUSINESS.addressFull}<br />{BUSINESS.hoursDisplay}</address>
          <div className="flex flex-wrap items-center gap-3">
            <CallLink
              href={BUSINESS.phoneUri}
              location="homepage"
              className="font-semibold text-brand-emerald underline underline-offset-4"
            >
              {BUSINESS.phoneDisplay}
            </CallLink>
            <a
              href={GOOGLE_MAPS_LISTING}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center border border-brand-emerald px-5 py-3 font-semibold text-brand-emerald hover:bg-surface-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold focus-visible:ring-offset-2"
            >
              View on Google Maps
            </a>
            <DirectionsLink
              href={GOOGLE_MAPS_DIRECTIONS}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center bg-accent-gold px-5 py-3 font-semibold text-brand-emerald hover:bg-accent-amber focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-emerald focus-visible:ring-offset-2"
            >
              Get directions
            </DirectionsLink>
          </div>
        </div>
      </div>
    </section>
  );
}
