import type { Metadata } from "next";
import type { DepartmentExperienceConfig } from "@/components/department-experience-page";
import { getOwnerPhoto } from "@/lib/owner-photos";

export const departmentPages = {
  restaurant: {
    department: "Restaurant",
    eyebrow: "Dining / Makerere Kavule",
    title: "Restaurant and dining",
    description:
      "The restaurant at Costa Rica Breeze Leisure Hub serves Ugandan and Continental cuisine, with indoor and outdoor seating in Makerere Kavule, Kampala. The venue's published hours are 24 hours a day.",
    image: getOwnerPhoto("restaurant")?.src,
    imageAlt: getOwnerPhoto("restaurant")?.alt,
    imageLabel: "Restaurant",
    detailHeading: "Hospitality and dining",
    detail:
      "Dining forms part of the venue's wider hospitality and leisure offering on Bombo Road. Its published opening hours are 24 hours daily.",
    pendingLabel: "Menu and prices / owner update pending",
    pendingCopy: "Current menu details and prices should be confirmed directly with the venue.",
    related: [
      { label: "Bar & Nightclub", href: "/bar-nightclub" },
      { label: "Events", href: "/events" },
    ],
  },
  barNightclub: {
    department: "Bar & Nightclub",
    eyebrow: "Bar and nightlife / Makerere Kavule",
    title: "Bar and nightlife",
    description:
      "The Makerere Kavule venue includes bar and nightlife services, live entertainment and sports screenings. Current schedules and service details should be confirmed directly.",
    image: "/images/bar-nightclub/costa-rica-breeze-bar-counter-warm-lighting-makerere.webp",
    imageAlt:
      "Warmly lit bar counter, illuminated bottle shelves and guest seating at Costa Rica Breeze in Makerere Kavule, Kampala",
    imageLabel: "Warmly lit bar counter",
    detailHeading: "Drinks, entertainment and sports",
    detail:
      "Bar services form part of Costa Rica Breeze Leisure Hub's hospitality offering. Live entertainment and sports screenings are also listed among the venue's activities.",
    pendingLabel: "Drinks and event details / owner update pending",
    pendingCopy:
      "Current drinks information, event schedules and availability should be confirmed directly with the venue.",
    related: [
      { label: "Restaurant", href: "/restaurant" },
      { label: "Events", href: "/events" },
    ],
  },
  saunaSteam: {
    department: "Sauna & Steam",
    eyebrow: "Wellness / Makerere Kavule",
    title: "Wellness and relaxation",
    description:
      "Costa Rica Breeze lists sauna, steam bath and massage among its wellness and relaxation services in Makerere Kavule, Kampala. Current availability and service details should be confirmed directly.",
    image: getOwnerPhoto("sauna")?.src,
    imageAlt: getOwnerPhoto("sauna")?.alt,
    imageLabel: "Sauna & Steam",
    detailHeading: "Sauna, steam and massage",
    detail:
      "Sauna, steam bath and massage are listed as part of the venue's wellness offering. Availability, conditions and prices should be confirmed before a visit.",
    pendingLabel: "Packages and prices / owner update pending",
    pendingCopy:
      "Package details, prices and current availability should be confirmed directly with the venue.",
    related: [
      { label: "Salon & Barbershop", href: "/salon-barbershop" },
      { label: "Car Wash", href: "/car-wash" },
    ],
  },
  salonBarbershop: {
    department: "Salon & Barbershop",
    eyebrow: "Personal care / Makerere Kavule",
    title: "Salon and barbershop",
    description:
      "Salon and barbershop services form part of Costa Rica Breeze Leisure Hub's personal-care offering in Makerere Kavule, Kampala. Current treatments and availability should be confirmed directly.",
    image: getOwnerPhoto("salon")?.src,
    imageAlt: getOwnerPhoto("salon")?.alt,
    imageLabel: "Salon & Barbershop",
    detailHeading: "Personal-care services",
    detail:
      "The salon and barbershop add a personal-care component to the venue's multi-service offering on Bombo Road.",
    pendingLabel: "Services and prices / owner update pending",
    pendingCopy:
      "Service details, prices and current availability should be confirmed directly with the venue.",
    related: [
      { label: "Sauna & Steam", href: "/sauna-steam" },
      { label: "Restaurant", href: "/restaurant" },
    ],
  },
  carWash: {
    department: "Car Wash",
    eyebrow: "On the move / Makerere Kavule",
    title: "Vehicle care",
    description:
      "A car-washing service is listed among the facilities at Costa Rica Breeze Leisure Hub on Bombo Road in Makerere Kavule, Kampala. Current availability should be confirmed directly.",
    image: getOwnerPhoto("carWash")?.src,
    imageAlt: getOwnerPhoto("carWash")?.alt,
    imageLabel: "Car Wash",
    detailHeading: "Car-washing service",
    detail:
      "Vehicle care broadens the venue's service range beyond hospitality, wellness and entertainment. Current service details should be confirmed before a visit.",
    pendingLabel: "Packages and prices / owner update pending",
    pendingCopy:
      "Available packages, prices and current operating arrangements should be confirmed directly with the venue.",
    related: [
      { label: "Restaurant", href: "/restaurant" },
      { label: "Salon & Barbershop", href: "/salon-barbershop" },
    ],
  },
  events: {
    department: "Events",
    eyebrow: "Gatherings / Makerere Kavule",
    title: "Events and venue enquiries",
    description:
      "Discover the live entertainment poster and ask Costa Rica Breeze Leisure Hub about current event dates, availability and arrangements in Makerere Kavule, Kampala.",
    image: "/images/events/costa-rica-breeze-free-style-night-shirtless-boss-poster-kampala.webp",
    imageAlt: "Free Style Night event poster featuring Shirtless Boss and Tendo Fad at Costa Rica Breeze in Makerere Kavule, Kampala",
    imageLabel: "Free Style Night",
    imageFit: "contain",
    detailHeading: "Event information",
    detail:
      "Event dates, availability and arrangements are not listed here and should be confirmed directly with the venue.",
    pendingLabel: "Upcoming events / owner update pending",
    pendingCopy: "Upcoming event listings are not currently published. Event details can be confirmed directly with the venue.",
    related: [
      { label: "Bar & Nightclub", href: "/bar-nightclub" },
      { label: "Restaurant", href: "/restaurant" },
    ],
  },
} satisfies Record<string, DepartmentExperienceConfig>;

const departmentRoutes = {
  restaurant: "restaurant",
  barNightclub: "bar-nightclub",
  saunaSteam: "sauna-steam",
  salonBarbershop: "salon-barbershop",
  carWash: "car-wash",
  events: "events",
} as const;

const departmentTitles = {
  restaurant: "Restaurant in Makerere Kavule, Kampala | Costa Rica Breeze",
  barNightclub: "Bar & Nightclub in Makerere Kavule, Kampala | Costa Rica Breeze",
  saunaSteam: "Sauna & Steam in Makerere Kavule, Kampala | Costa Rica Breeze",
  salonBarbershop: "Salon & Barbershop in Makerere Kavule, Kampala | Costa Rica Breeze",
  carWash: "Car Wash on Bombo Road, Kampala | Costa Rica Breeze",
  events: "Events Venue in Makerere Kavule, Kampala | Costa Rica Breeze",
} as const;

export function getDepartmentMetadata(
  key: keyof typeof departmentPages
): Metadata {
  const experience = departmentPages[key];
  const route = `/${departmentRoutes[key]}`;
  const title = departmentTitles[key];

  return {
    title,
    description: experience.description,
    alternates: { canonical: route },
    openGraph: {
      title,
      description: experience.description,
      url: route,
      ...(experience.image
        ? {
            images: [
              {
                url: experience.image,
                alt: experience.imageAlt ?? experience.department,
              },
            ],
          }
        : {}),
    },
  };
}
