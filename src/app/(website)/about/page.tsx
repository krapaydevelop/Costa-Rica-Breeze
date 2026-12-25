import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getOwnerPhoto } from "@/lib/owner-photos";
import { getSiteSettings } from "@/lib/site-content";
import { BUSINESS } from "@/lib/site-settings";
import { CallLink } from "@/components/analytics/tracked-links";
import { getPublicPageMetadata } from "@/lib/seo/metadata";
import { PageJsonLd } from "@/components/page-json-ld";

const aboutTitle = "About Costa Rica Breeze Leisure Hub | Makerere, Kampala";
export const metadata: Metadata = getPublicPageMetadata({
  title: aboutTitle,
  description: "Get to know Costa Rica Breeze Leisure Hub in Makerere Kavule, Kampala: dining, nightlife, wellness, personal care, vehicle care and event enquiries.",
  path: "/about",
  image: getOwnerPhoto("bar")?.src,
  imageAlt: getOwnerPhoto("bar")?.alt,
});

const experiences = [
  { name: "Restaurant & dining", href: "/restaurant", group: "restaurant" as const, note: "Ugandan and Continental dining" },
  { name: "Bar & nightlife", href: "/bar-nightclub", group: "bar" as const, note: "Drinks, entertainment and sports" },
  { name: "Sauna & steam", href: "/sauna-steam", group: "sauna" as const, note: "Wellness and relaxation" },
  { name: "Salon & barbershop", href: "/salon-barbershop", group: "salon" as const, note: "Personal care services" },
  { name: "Car wash", href: "/car-wash", group: "carWash" as const, note: "Vehicle care on site" },
  { name: "Events & celebrations", href: "/events", group: "events" as const, note: "Ask about event arrangements" },
];

export default async function AboutPage() {
  const settings = await getSiteSettings();
  const hero = getOwnerPhoto("bar");

  return (
    <main className="overflow-hidden bg-surface-ivory">
      <PageJsonLd title={aboutTitle} path="/about" />
      <section className="bg-brand-forest text-surface-ivory">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-8 md:grid-cols-[1fr_0.92fr] md:items-center md:gap-14 md:py-20">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-surface-ivory">
              Makerere Kavule · Kampala
            </p>
            <h1 className="mt-5 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              A little more room for the good things in life.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-surface-ivory/85 sm:text-lg sm:leading-8">
              {settings.display_name} brings dining, nightlife, wellness, personal care and everyday services together in one welcoming destination.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="#experiences" className="inline-flex min-h-12 items-center justify-center bg-accent-gold px-5 py-3 text-sm font-semibold text-brand-emerald transition hover:bg-accent-amber">
                Explore the experiences
              </Link>
              <Link href="/contact" className="inline-flex min-h-12 items-center justify-center border border-white/50 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
                Find the Leisure Hub
              </Link>
            </div>
          </div>
          <figure className="relative min-h-[280px] overflow-hidden rounded-sm border border-white/20 md:min-h-[430px]">
            {hero ? (
              <Image src={hero.src} alt={hero.alt} fill priority sizes="(max-width: 768px) 100vw, 45vw" className="object-cover" />
            ) : (
              <div className="min-h-[280px] bg-brand-emerald md:min-h-[430px]" />
            )}
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent px-5 pb-5 pt-14 text-sm font-medium text-white">
              Costa Rica Breeze Leisure Hub · Makerere Kavule
            </figcaption>
          </figure>
        </div>
      </section>

      <section id="experiences" className="mx-auto max-w-7xl px-5 py-14 sm:px-8 md:py-20">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-forest">One destination, many ways to spend your time</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-brand-emerald sm:text-4xl">A multi-service leisure destination</h2>
          <p className="mt-4 text-base leading-7 text-surface-charcoal/75">
            From a meal or a night out to a moment of care and relaxation, discover the services available at Costa Rica Breeze.
          </p>
        </div>
        <ul className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {experiences.map((item) => {
            const photo = getOwnerPhoto(item.group);
            return (
              <li key={item.href}>
                <Link href={item.href} className="group block h-full overflow-hidden rounded-sm border border-surface-charcoal/10 bg-white transition hover:-translate-y-1 hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-emerald">
                  {photo && (
                    <div className="relative h-48 overflow-hidden bg-brand-forest/10">
                      <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition duration-500 group-hover:scale-[1.03]" />
                    </div>
                  )}
                  <div className="p-5">
                    <h3 className="text-lg font-semibold text-brand-emerald">{item.name}</h3>
                    <p className="mt-2 text-sm leading-6 text-surface-charcoal/70">{item.note}</p>
                    <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand-forest">
                      Discover more <span aria-hidden="true" className="transition group-hover:translate-x-1">→</span>
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="bg-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-12 sm:px-8 md:grid-cols-[1fr_0.8fr] md:items-center md:gap-16 md:py-16">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-forest">Easy to find</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-brand-emerald">Your Leisure Hub in Makerere Kavule</h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-surface-charcoal/75">{BUSINESS.addressFull}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <CallLink href={BUSINESS.phoneUri} location="contact" className="inline-flex min-h-11 items-center border border-brand-forest px-4 py-2 text-sm font-semibold text-brand-forest hover:bg-brand-forest hover:text-white">Call {BUSINESS.phoneDisplay}</CallLink>
              <Link href="/contact" className="inline-flex min-h-11 items-center bg-brand-forest px-4 py-2 text-sm font-semibold text-white hover:bg-brand-emerald">Contact & directions</Link>
            </div>
          </div>
          <aside className="border-l-4 border-accent-gold bg-surface-ivory p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-forest">Costa Rica Breeze Leisure Hub</p>
            <p className="mt-3 text-lg font-medium leading-7 text-brand-emerald">Good food, good company and more ways to unwind—all in one place.</p>
            <p className="mt-5 text-sm"><Link className="underline" href="/contact">Privacy questions? Contact us.</Link></p>
          </aside>
        </div>
      </section>
    </main>
  );
}
