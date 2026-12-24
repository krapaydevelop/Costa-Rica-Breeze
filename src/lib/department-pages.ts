import type { Metadata } from "next";
import type { DepartmentExperienceConfig } from "@/components/department-experience-page";
import { getOwnerPhoto } from "@/lib/owner-photos";
import { BUSINESS } from "@/lib/site-settings";
import { getPublicPageMetadata } from "@/lib/seo/metadata";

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
    image: "/images/events/costa-rica-breeze-bizzy-band-live-music-poster-corrected.webp",
    imageAlt: "Costa Rica Breeze presents Bizzy Band every Saturday with DJ Beats; poster footer shows the current call, WhatsApp and email contacts",
    imageLabel: "Bizzy Band live music · Every Saturday",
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
  barNightclub: "Bar & Nightclub in Kampala | Costa Rica Breeze Leisure Hub",
  saunaSteam: "Sauna & Steam in Kampala | Costa Rica Breeze Leisure Hub",
  salonBarbershop: "Salon & Barbershop | Costa Rica Breeze, Kampala, Uganda",
  carWash: "Car Wash on Bombo Road, Kampala | Costa Rica Breeze",
  events: "Events Venue in Makerere Kavule, Kampala | Costa Rica Breeze",
} as const;

const departmentDescriptions = {
  restaurant: "Visit the Costa Rica Breeze restaurant in Makerere Kavule, Kampala. Open 24 hours; contact the team for the current menu, prices and dining information.",
  barNightclub: "Visit the Costa Rica Breeze bar and nightlife venue in Makerere Kavule, Kampala. Open 24 hours; contact the team for current services and schedules.",
  saunaSteam: "Explore sauna, steam bath and massage at Costa Rica Breeze in Makerere Kavule, Kampala. Contact the team to confirm current availability and details.",
  salonBarbershop: "Find salon and barbershop services at Costa Rica Breeze in Makerere Kavule, Kampala. Contact the team for current treatments, prices and availability.",
  carWash: "Costa Rica Breeze lists car washing at its Makerere Kavule venue on Bombo Road, Kampala. Contact the team to check current packages and availability.",
  events: "Enquire about hosting an event at Costa Rica Breeze in Makerere Kavule, Kampala. Contact the team directly to confirm dates, space and arrangements.",
} as const;

export function getDepartmentMetadata(
  key: keyof typeof departmentPages
): Metadata {
  const experience = departmentPages[key];
  const route = `/${departmentRoutes[key]}`;
  const title = departmentTitles[key];
  return getPublicPageMetadata({
    title,
    description: departmentDescriptions[key],
    path: route,
    image: experience.image,
    imageAlt: experience.imageAlt ?? experience.department,
  });
}
