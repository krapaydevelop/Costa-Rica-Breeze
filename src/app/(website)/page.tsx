import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { TikTokSection } from "@/components/homepage/tiktok-section";
import { LocationSection } from "@/components/location/location-section";
import { tokens } from "@/lib/tokens";
import {
  getOwnerPhoto,
  getOwnerPhotoBySource,
  OWNER_PHOTOS,
} from "@/lib/owner-photos";

const homeTitle = "Restaurant & Bar in Makerere Kavule, Kampala | Costa Rica Breeze";
const homeDescription =
  "Visit Costa Rica Breeze Leisure Restaurant & Bar in Makerere Kavule, Kampala. Explore Ugandan and Continental dining, a bar, sauna and steam, salon, car wash, and event enquiries on Bombo Road.";

export const metadata: Metadata = {
  title: homeTitle,
  description: homeDescription,
  alternates: { canonical: "/" },
  openGraph: {
    title: homeTitle,
    description: homeDescription,
    url: "/",
    images: [
      {
        url: "/images/venue/costa-rica-breeze-bar-counter-welcome-makerere-kampala.webp",
        width: 1280,
        height: 960,
        alt: "Welcoming bar counter and seating at Costa Rica Breeze in Makerere Kavule, Kampala",
      },
    ],
  },
};

type HomeExperience = {
  title: string;
  category: string;
  href: string;
  image?: string;
  alt?: string;
  imageCaption?: string;
  tone: string;
  summary: string;
};

const experiences: HomeExperience[] = [
  {
    title: "Restaurant",
    category: "Dining · Makerere Kavule",
    href: "/restaurant",
    image: getOwnerPhoto("restaurant")?.src,
    alt: getOwnerPhoto("restaurant")?.alt,
    tone: tokens.colors.forest,
    summary: "Ugandan and Continental cuisine with indoor and outdoor seating.",
  },
  {
    title: "Bar & Nightclub",
    category: "Bar · Kampala",
    href: "/bar-nightclub",
    image: getOwnerPhotoBySource("70050.jpg")?.src,
    alt: getOwnerPhotoBySource("70050.jpg")?.alt,
    imageCaption: "Bar counter with blue accent lighting · Makerere Kavule",
    tone: tokens.colors.charcoal,
    summary: "Drinks, live entertainment and sports screenings at the venue.",
  },
  {
    title: "Sauna & Steam",
    category: "Sauna & steam · Makerere",
    href: "/sauna-steam",
    image: getOwnerPhoto("sauna")?.src,
    alt: getOwnerPhoto("sauna")?.alt,
    tone: tokens.colors.forest,
    summary: "Sauna and steam are part of the leisure offering. Contact us to confirm current availability.",
  },
  {
    title: "Salon & Barbershop",
    category: "Salon & barbershop · Bombo Road",
    href: "/salon-barbershop",
    image: getOwnerPhoto("salon")?.src,
    alt: getOwnerPhoto("salon")?.alt,
    tone: tokens.colors.charcoal,
    summary: "Salon and barbershop services; ask the team to confirm current availability.",
  },
  {
    title: "Car Wash",
    category: "Car wash · Bombo Road",
    href: "/car-wash",
    image: getOwnerPhoto("carWash")?.src,
    alt: getOwnerPhoto("carWash")?.alt,
    tone: tokens.colors.forest,
    summary: "The car wash is at the Bombo Road venue. Call ahead to check availability.",
  },
  {
    title: "Events",
    category: "Events · Kampala",
    href: "/events",
    image: getOwnerPhoto("events")?.src,
    alt: getOwnerPhoto("events")?.alt,
    tone: tokens.colors.charcoal,
    summary: "Contact the team about venue enquiries, dates and event arrangements.",
  },
];

const heroPhoto = getOwnerPhotoBySource("70046.jpg");
const tripAdvisorPhoto = OWNER_PHOTOS.find((photo) => photo.group === "trust");

export default function HomePage() {
  return (
    <main className="overflow-hidden">
      <section
        className="text-surface-ivory"
        style={{ backgroundColor: tokens.colors.forest, color: tokens.colors.ivory }}
      >
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-8 md:grid-cols-2 md:items-center md:gap-14 md:py-20">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-gold">
              Makerere Kavule / Bombo Road
            </p>
            <h1 className="mt-5 max-w-2xl text-5xl font-semibold leading-[1.02] sm:text-6xl">
              EAT. UNWIND. CELEBRATE.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-surface-ivory/85 sm:text-lg">
              A 24-hour place for good food, leisure and time together in Kampala.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={{ pathname: "/", hash: "experiences" }}
                className="inline-flex min-h-12 items-center justify-center bg-accent-gold px-5 py-3 text-sm font-bold text-brand-emerald hover:bg-accent-amber"
              >
                EXPLORE OUR EXPERIENCES
              </Link>
              <Link
                href="/contact"
                className="inline-flex min-h-12 items-center justify-center border px-5 py-3 text-sm font-semibold text-surface-ivory hover:bg-white/10"
                style={{ borderColor: tokens.colors.ivory }}
              >
                MAKE A RESERVATION
              </Link>
            </div>
            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.16em] text-accent-gold">
              Open 24 hours / every day
            </p>
          </div>
          <figure className="relative min-h-[280px] overflow-hidden border border-white/20 md:min-h-[440px]">
            <Image
              src={heroPhoto?.src ?? "/images/bar-nightclub/bar-nightclub-vip-lights-kampala.jpg"}
              alt={heroPhoto?.alt ?? "VIP nightclub lighting at Costa Rica Breeze Kampala"}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
            <div
              className="absolute inset-0"
              style={{ backgroundColor: `${tokens.colors.forest}33` }}
            />
            <figcaption className="absolute bottom-0 left-0 bg-brand-emerald px-4 py-3 text-xs font-semibold uppercase tracking-wider text-white">
              {heroPhoto?.caption ?? "Bar counter and seating in Makerere Kavule, Kampala"}
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-5 px-5 py-12 sm:px-8 md:grid-cols-[0.7fr_1.3fr] md:items-end md:py-16">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-forest">
            Welcome to Costa Rica Breeze
          </p>
          <h2 className="mt-3 text-3xl font-semibold leading-tight text-brand-emerald">
            Kampala, with room for every kind of visit.
          </h2>
        </div>
        <p className="max-w-3xl text-base leading-7 text-surface-charcoal/80">
          Find us in Makerere Kavule on Bombo Road, next to Tosha Petrol Station. We
          are open 24 hours, with Ugandan and Continental cuisine, indoor and outdoor
          seating, live entertainment and sports screenings.
        </p>
      </section>

      <section id="experiences" className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-forest">
                Six ways to spend your time
              </p>
              <h2 className="mt-3 text-3xl font-semibold text-brand-emerald">
                Explore our experiences
              </h2>
            </div>
            <Link
              href="/contact"
              className="text-sm font-semibold text-brand-emerald underline decoration-accent-gold decoration-2 underline-offset-4"
            >
              Plan your visit
            </Link>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {experiences.map((experience, index) => (
              <article key={experience.href} className="min-w-0 border border-surface-charcoal/10">
                <Link href={experience.href} className="group block h-full">
                  <figure className="relative aspect-[4/3] overflow-hidden">
                    {experience.image ? (
                      <Image
                        src={experience.image}
                        alt={experience.alt ?? `[placeholder] ${experience.title} photo pending`}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div
                        role="img"
                        aria-label="Costa Rica Breeze events artwork placeholder; event photography pending"
                        className="flex h-full flex-col justify-between p-5 text-surface-ivory"
                        style={{ backgroundColor: experience.tone }}
                      >
                        <span className="text-xs font-semibold uppercase tracking-[0.2em]">
                          Costa Rica Breeze
                        </span>
                        <span className="text-4xl font-semibold uppercase">Events</span>
                      </div>
                    )}
                    {experience.image && (
                      <div
                        className="absolute inset-0"
                        style={{ backgroundColor: `${experience.tone}22` }}
                      />
                    )}
                    <figcaption className="absolute bottom-0 right-0 bg-brand-emerald px-3 py-2 text-[10px] font-semibold uppercase tracking-wider text-white">
                      {experience.image
                        ? experience.imageCaption ?? experience.category
                        : "Event photo pending"}
                    </figcaption>
                  </figure>
                  <div className="flex min-h-44 items-start justify-between gap-4 p-5">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-forest">
                        {experience.category}
                      </p>
                      <h3 className="mt-2 text-xl font-semibold text-surface-charcoal">
                        {experience.title}
                      </h3>
                      <p className="mt-2 max-w-sm text-sm leading-6 text-surface-charcoal/75">
                        {experience.summary}
                      </p>
                    </div>
                    <span
                      className="pt-1 text-sm font-bold"
                      style={{ color: index % 2 === 0 ? tokens.colors.gold : tokens.colors.forest }}
                    >
                      0{index + 1}
                    </span>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <TikTokSection />
      <LocationSection />
      {tripAdvisorPhoto && (
        <section className="bg-white py-12 sm:py-16">
          <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 sm:px-8 md:grid-cols-[1fr_auto]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-forest">TripAdvisor</p>
              <h2 className="mt-3 text-3xl font-semibold text-brand-emerald">Share your experience</h2>
              <p className="mt-3 max-w-2xl text-base leading-7 text-surface-charcoal/80">
                Scan the review QR code or open TripAdvisor to share your experience.
              </p>
              <a
                href="https://www.tripadvisor.com/Restaurant_Review-g293841-d34681960-Reviews-Costa_Rica_Breeze_Leisure_Restaurant_Bar-Kampala_Central_Region.html"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex min-h-11 items-center rounded bg-brand-emerald px-5 py-3 text-sm font-semibold text-white hover:bg-brand-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold focus-visible:ring-offset-2"
              >
                Write a review on TripAdvisor
              </a>
            </div>
            <Image
              src={tripAdvisorPhoto.src}
              alt={tripAdvisorPhoto.alt}
              width={tripAdvisorPhoto.width}
              height={tripAdvisorPhoto.height}
              sizes="(max-width: 768px) 50vw, 220px"
              className="h-auto w-44 rounded-lg object-contain"
            />
          </div>
        </section>
      )}
    </main>
  );
}
