import type { Metadata } from "next";
import type { DepartmentExperienceConfig } from "@/components/department-experience-page";
import { getOwnerPhoto } from "@/lib/owner-photos";
import { BUSINESS } from "@/lib/site-settings";

export const departmentPages = {
  restaurant: {
    department: "Restaurant",
    eyebrow: "Dining / Makerere Kavule",
    title: "Restaurant and dining",
    description:
      `Visit the restaurant at Costa Rica Breeze Leisure Hub in Makerere Kavule, Kampala. ${BUSINESS.hoursDisplay}. Contact the team for current menu and price information.`,
    image: getOwnerPhoto("restaurant")?.src,
    imageAlt: getOwnerPhoto("restaurant")?.alt,
    imageLabel: "Restaurant",
    detailHeading: "Hospitality and dining",
    detail:
      `The restaurant is part of Costa Rica Breeze Leisure Hub on Bombo Road. Ask the team for today's dishes and current prices. ${BUSINESS.hoursDisplay}.`,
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
      `Costa Rica Breeze Leisure Hub offers bar and nightlife experiences in Makerere Kavule. ${BUSINESS.hoursDisplay}. Contact the team for current service information and schedules.`,
    image: getOwnerPhoto("bar")?.src,
    imageAlt: getOwnerPhoto("bar")?.alt,
    imageLabel: "Warmly lit bar counter",
    detailHeading: "Drinks, entertainment and sports",
    detail:
      "Contact the team directly for current bar service details, entertainment information and schedules.",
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
      "Ask Costa Rica Breeze Leisure Hub about event dates, availability and arrangements in Makerere Kavule, Kampala.",
    image: getOwnerPhoto("events")?.src,
    imageAlt: getOwnerPhoto("events")?.alt,
    imageLabel: "Events and celebrations",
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
    twitter: {
      card: "summary_large_image",
      title,
      description: experience.description,
      images: [experience.image ?? "/images/brand/costa-rica-breeze-logo.jpg"],
    },
  };
}
