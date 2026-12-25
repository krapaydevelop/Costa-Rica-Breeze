import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { TikTokSection } from "@/components/homepage/tiktok-section";
import { LocationSection } from "@/components/location/location-section";
import { getOwnerPhoto, OWNER_PHOTOS } from "@/lib/owner-photos";
import { BUSINESS } from "@/lib/site-settings";
import { getPublicPageMetadata } from "@/lib/seo/metadata";
import { getPublishedUpdates } from "@/lib/updates/queries";

const homeTitle = "Costa Rica Breeze Leisure Hub | Makerere Kavule, Kampala";
const homeDescription =
  "Discover Costa Rica Breeze Leisure Hub in Makerere Kavule, Kampala: restaurant, bar and nightlife, wellness, salon, car wash and event enquiries.";

export const metadata: Metadata = getPublicPageMetadata({
  title: homeTitle,
  description: homeDescription,
  path: "/",
  image: "/images/venue/costa-rica-breeze-bar-counter-welcome-makerere-kampala.jpg",
  imageAlt: "Bar counter and guest seating at Costa Rica Breeze in Makerere Kavule, Kampala",
});

type Experience = {
  title: string;
  category: string;
  href: string;
  image?: string;
  alt?: string;
  summary: string;
  index: string;
};

const experiences: Experience[] = [
  { title: "Restaurant", category: "Dining", href: "/restaurant", image: getOwnerPhoto("restaurant")?.src, alt: getOwnerPhoto("restaurant")?.alt, summary: "The restaurant serves Ugandan and Continental cuisine, with indoor and outdoor seating.", index: "01" },
  { title: "Bar & Nightclub", category: "Drinks and nightlife", href: "/bar-nightclub", image: "/images/venue/costa-rica-breeze-bar-seating-makerere-kampala.jpg", alt: "Guest seating and illuminated bar at Costa Rica Breeze Leisure Hub in Makerere Kavule, Kampala", summary: "The bar and nightlife facilities host drinks, live entertainment and sports screenings.", index: "02" },
  { title: "Sauna & Steam", category: "Wellness", href: "/sauna-steam", image: getOwnerPhoto("sauna")?.src, alt: getOwnerPhoto("sauna")?.alt, summary: "Sauna and steam facilities form part of the venue's wellness offering. Availability should be confirmed.", index: "03" },
  { title: "Salon & Barbershop", category: "Personal care", href: "/salon-barbershop", image: getOwnerPhoto("salon")?.src, alt: getOwnerPhoto("salon")?.alt, summary: "Salon and barbershop services add a personal-care component to the venue.", index: "04" },
  { title: "Car Wash", category: "Vehicle care", href: "/car-wash", image: getOwnerPhoto("carWash")?.src, alt: getOwnerPhoto("carWash")?.alt, summary: "A car-washing service is listed among the venue's facilities. Current availability should be confirmed.", index: "05" },
  { title: "Events", category: "Entertainment", href: "/events", image: getOwnerPhoto("events")?.src, alt: getOwnerPhoto("events")?.alt, summary: "The venue accepts event enquiries; dates and arrangements are confirmed directly.", index: "06" },
];

const heroPhoto = {
  src: "/images/venue/costa-rica-breeze-welcome-bar-makerere-kampala.jpg",
  alt: "Illuminated bar shelves, counter and seating at Costa Rica Breeze Leisure Hub in Makerere Kavule, Kampala",
};
const barPhoto = {
  src: "/images/venue/costa-rica-breeze-bar-interior-makerere-kampala.jpg",
  alt: "Bar counter, illuminated bottle displays and football screen at Costa Rica Breeze Leisure Hub, Kampala",
};
const foodPhoto = getOwnerPhoto("restaurant");
const reviewPhoto = OWNER_PHOTOS.find((photo) => photo.group === "trust");

export default async function HomePage() {
  const latestUpdates = await getPublishedUpdates({ limit: 3 });
  return (
    <main className="overflow-hidden">
      <section className="relative isolate flex min-h-[calc(100svh-64px)] items-end overflow-hidden bg-brand-forest text-surface-ivory sm:min-h-[calc(100svh-72px)]">
        <Image
          src={heroPhoto.src}
          alt={heroPhoto.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-[62%_54%] sm:object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{ background: "linear-gradient(90deg, rgba(3, 34, 27, .92) 0%, rgba(3, 34, 27, .78) 36%, rgba(3, 34, 27, .30) 72%, rgba(3, 34, 27, .18) 100%)" }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{ background: "linear-gradient(0deg, rgba(3, 34, 27, .76) 0%, rgba(3, 34, 27, .08) 42%, rgba(3, 34, 27, .15) 100%)" }}
        />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-14 pt-20 sm:px-8 sm:pb-20 md:pb-24">
          <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-accent-gold sm:text-xs">
            <span aria-hidden="true" className="h-px w-8 bg-accent-gold" /> Makerere Kavule · Bombo Road · Kampala
          </p>
          <h1 className="mt-6 max-w-5xl text-[clamp(2.7rem,8vw,7.5rem)] font-semibold uppercase leading-[.88] tracking-[-0.055em] text-white">
            Costa Rica Breeze
            <span className="mt-3 block font-serif text-[clamp(1.7rem,4vw,3.25rem)] font-normal italic uppercase leading-none tracking-[0.08em] text-accent-gold">Leisure Hub</span>
          </h1>
          <p className="mt-7 max-w-2xl font-serif text-2xl italic leading-tight text-surface-ivory sm:text-3xl md:text-4xl">
            Where Leisure Meets Experience.
          </p>
          <p className="mt-4 max-w-2xl text-xs font-semibold uppercase leading-6 tracking-[0.15em] text-white/85 sm:text-sm sm:tracking-[0.19em]">
            Restaurant <span className="px-1.5 text-accent-gold" aria-hidden="true">•</span> Bar <span className="px-1.5 text-accent-gold" aria-hidden="true">•</span> Wellness <span className="px-1.5 text-accent-gold" aria-hidden="true">•</span> Personal Care <span className="px-1.5 text-accent-gold" aria-hidden="true">•</span> Entertainment
          </p>
          <div className="mt-8 flex flex-col gap-3 min-[420px]:flex-row">
            <Link href="#experiences" className="inline-flex min-h-12 items-center justify-center border border-accent-gold bg-accent-gold px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-brand-emerald transition-colors hover:bg-accent-amber focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-forest">
              Explore Our Services <svg aria-hidden="true" viewBox="0 0 20 20" className="ml-4 h-4 w-4 fill-none stroke-current stroke-2"><path d="M5 15 15 5M6 5h9v9" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </Link>
            <Link href="/contact" className="inline-flex min-h-12 items-center justify-center border border-white/70 bg-brand-forest/20 px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold">
              Make a Reservation
            </Link>
          </div>
          <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.17em] text-white/80">{BUSINESS.hoursDisplay}</p>
        </div>
      </section>

      <section className="border-b border-surface-charcoal/10 bg-surface-ivory">
        <div className="mx-auto grid max-w-7xl gap-5 px-5 py-6 sm:px-8 md:grid-cols-3 md:gap-8">
          <div><p className="text-[10px] font-bold uppercase tracking-[0.18em] text-brand-emerald">Location</p><p className="mt-1 text-sm font-semibold text-brand-emerald">Makerere Kavule · Bombo Road</p></div>
          <div className="md:border-x md:border-surface-charcoal/10 md:px-8"><p className="text-[10px] font-bold uppercase tracking-[0.18em] text-brand-emerald">Hours</p><p className="mt-1 text-sm font-semibold text-brand-emerald">{BUSINESS.hoursDisplay}</p></div>
          <div className="flex items-center justify-between gap-4"><div><p className="text-[10px] font-bold uppercase tracking-[0.18em] text-brand-emerald">Contact</p><p className="mt-1 text-sm font-semibold text-brand-emerald">Reservations and general enquiries</p></div><Link href="/contact" className="text-sm font-bold text-brand-emerald underline decoration-accent-gold decoration-2 underline-offset-4">Contact details ↗</Link></div>
        </div>
      </section>

      <section id="experiences" className="bg-surface-ivory py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-5 md:grid-cols-[0.85fr_1.15fr] md:items-end">
            <div><p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-emerald">Services at the venue</p><h2 className="mt-3 max-w-xl text-3xl font-semibold leading-tight text-brand-emerald sm:text-4xl">A multi-service destination in Makerere.</h2></div>
            <div className="flex flex-wrap items-end justify-between gap-4 md:pb-1"><p className="max-w-lg text-sm leading-6 text-surface-charcoal/70">The hub combines restaurant and bar services with wellness, personal care, vehicle care and event enquiries.</p><Link href="/contact" className="shrink-0 text-sm font-semibold text-brand-emerald underline decoration-accent-gold decoration-2 underline-offset-4">Contact details ↗</Link></div>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {experiences.map((item) => (
              <article key={item.href} className="group relative min-w-0 overflow-hidden bg-white shadow-sm ring-1 ring-black/5 transition-shadow hover:shadow-xl">
                <Link href={item.href} className="block focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-accent-gold">
                  <figure className="relative aspect-[4/3] overflow-hidden bg-brand-forest">
                    {item.image ? <Image src={item.image} alt={item.alt ?? `${item.title} at Costa Rica Breeze`} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.04]" /> : <div className="flex h-full items-center justify-center text-sm text-white/70">Photo coming soon</div>}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4 text-white"><span className="text-[10px] font-bold uppercase tracking-[0.18em]">{item.category}</span><span className="text-xs text-white/80">Explore ↗</span></figcaption>
                  </figure>
                  <div className="flex min-h-40 justify-between gap-4 p-5 sm:p-6"><div><h3 className="text-xl font-semibold text-brand-emerald">{item.title}</h3><p className="mt-2 max-w-sm text-sm leading-6 text-surface-charcoal/70">{item.summary}</p></div><span className="pt-1 font-serif text-lg italic text-brand-emerald">{item.index}</span></div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:px-8 md:grid-cols-[1.05fr_0.95fr] md:items-center md:gap-14">
          <figure className="relative min-h-[320px] overflow-hidden sm:min-h-[430px]">
            {barPhoto && <Image src={barPhoto.src} alt={barPhoto.alt} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />}
            <div className="absolute inset-0 bg-gradient-to-t from-brand-forest/50 to-transparent" />
            <figcaption className="absolute bottom-0 left-0 bg-brand-forest px-4 py-3 text-xs font-semibold uppercase tracking-wider text-white">A place to meet, relax and enjoy</figcaption>
          </figure>
          <div className="relative py-2 md:py-8">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-forest">Overview</p>
            <h2 className="mt-4 max-w-xl text-3xl font-semibold leading-tight text-brand-emerald sm:text-4xl">Hospitality and leisure in Makerere Kavule.</h2>
            <p className="mt-5 max-w-xl text-base leading-7 text-surface-charcoal/75">Located on Bombo Road near Tosha Petrol Station, Costa Rica Breeze Leisure Hub brings several service categories together at one Kampala address. Its facilities include dining, bar services, wellness, personal care, vehicle care and entertainment.</p>
            <div className="mt-7 flex flex-wrap gap-3"><Link href="/gallery" className="inline-flex min-h-11 items-center border border-brand-emerald px-5 py-3 text-sm font-semibold text-brand-emerald hover:bg-brand-emerald hover:text-white">View photographs</Link><Link href="/about" className="inline-flex min-h-11 items-center px-3 py-3 text-sm font-semibold text-brand-emerald underline decoration-accent-gold decoration-2 underline-offset-4">About the venue ↗</Link></div>
          </div>
            {foodPhoto && <div className="hidden md:block md:col-span-2"><div className="flex items-center gap-5 border-t border-surface-charcoal/10 pt-6"><span className="text-xs font-bold uppercase tracking-[0.18em] text-brand-forest">From the kitchen</span><Image src={foodPhoto.src} alt={foodPhoto.alt} width={96} height={128} sizes="96px" className="h-20 w-16 rounded object-cover"/><span className="max-w-sm text-sm leading-6 text-surface-charcoal/70">Fresh flavours and relaxed dining are part of the Costa Rica Breeze experience.</span><Link href="/restaurant" className="ml-auto text-sm font-semibold text-brand-emerald underline decoration-accent-gold decoration-2 underline-offset-4">Explore dining ↗</Link></div></div>}
        </div>
      </section>

      {latestUpdates.length > 0 && <section className="bg-surface-ivory py-14 sm:py-20"><div className="mx-auto max-w-7xl px-5 sm:px-8"><div className="flex flex-wrap items-end justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-forest">News from the hub</p><h2 className="mt-2 text-3xl font-semibold text-brand-emerald sm:text-4xl">Latest updates</h2></div><Link href="/updates" className="text-sm font-semibold text-brand-emerald underline decoration-accent-gold decoration-2 underline-offset-4">All updates →</Link></div><div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{latestUpdates.map((update) => <article key={update.id} className="overflow-hidden border border-surface-charcoal/10 bg-white">{update.cover_image && <div className="relative aspect-[4/3] bg-brand-forest/5"><Image src={update.cover_image} alt={`${update.title} cover`} fill unoptimized sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-contain" loading="lazy" /></div>}<div className="p-5"><p className="text-xs font-bold uppercase tracking-wider text-brand-forest">{update.category.replaceAll("_", " ")}</p><h3 className="mt-2 text-xl font-semibold text-brand-emerald"><Link href={`/updates/${update.slug}`} className="hover:underline">{update.title}</Link></h3><p className="mt-2 line-clamp-3 text-sm leading-6 text-surface-charcoal/75">{update.excerpt || update.body}</p></div></article>)}</div></div></section>}

      <TikTokSection />
      <LocationSection />
      {reviewPhoto && (
        <section className="bg-surface-ivory py-12 sm:py-16">
          <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 sm:px-8 md:grid-cols-[1fr_auto]">
            <div><p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-forest">TripAdvisor</p><h2 className="mt-3 text-3xl font-semibold text-brand-emerald">Share your experience</h2><p className="mt-3 max-w-2xl text-base leading-7 text-surface-charcoal/80">Scan the review QR code or open TripAdvisor to share your experience.</p><a href="https://www.tripadvisor.com/Restaurant_Review-g293841-d34681960-Reviews-Costa_Rica_Breeze_Leisure_Restaurant_Bar-Kampala_Central_Region.html" target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex min-h-11 items-center rounded bg-brand-emerald px-5 py-3 text-sm font-semibold text-white hover:bg-brand-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold focus-visible:ring-offset-2">Write a review on TripAdvisor</a></div>
            <Image src={reviewPhoto.src} alt={reviewPhoto.alt} width={reviewPhoto.width} height={reviewPhoto.height} sizes="(max-width: 768px) 50vw, 220px" className="h-auto w-44 rounded-lg object-contain" />
          </div>
        </section>
      )}
    </main>
  );
}
