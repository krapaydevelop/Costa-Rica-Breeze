import type { Metadata } from "next";
import type { DepartmentExperienceConfig } from "@/components/department-experience-page";
import { getOwnerPhoto } from "@/lib/owner-photos";

export const departmentPages = {
  restaurant: {
    department: "Restaurant",
    eyebrow: "Dining / Makerere Kavule",
    title: "A table for every kind of day.",
    description:
      "Explore Ugandan and Continental cuisine at Costa Rica Breeze, with indoor and outdoor seating in Makerere Kavule. Our venue operates 24 hours.",
    image: getOwnerPhoto("restaurant")?.src,
    imageAlt: getOwnerPhoto("restaurant")?.alt,
    imageLabel: "Restaurant",
    detailHeading: "A relaxed place to dine",
    detail:
      "Join us on Bombo Road for a restaurant experience with indoor and outdoor seating. Costa Rica Breeze is open 24 hours.",
    pendingLabel: "Menu and prices / owner update pending",
    pendingCopy: "Menu and prices available on request - call or WhatsApp.",
    related: [
      { label: "Bar & Nightclub", href: "/bar-nightclub" },
      { label: "Events", href: "/events" },
    ],
  },
  barNightclub: {
    department: "Bar & Nightclub",
    eyebrow: "Bar and nightlife / Makerere Kavule",
    title: "Make room for a night out.",
    description:
      "Meet up for drinks, live entertainment and sports screenings at Costa Rica Breeze in Makerere Kavule. The venue is open 24 hours.",
    image: "/images/bar-nightclub/costa-rica-breeze-bar-counter-warm-lighting-makerere.webp",
    imageAlt:
      "Warmly lit bar counter, illuminated bottle shelves and guest seating at Costa Rica Breeze in Makerere Kavule, Kampala",
    imageLabel: "Warmly lit bar counter",
    detailHeading: "Drinks, entertainment and sports",
    detail:
      "Costa Rica Breeze brings bar service together with live entertainment and sports screenings. Contact us for current information.",
    pendingLabel: "Drinks and event details / owner update pending",
    pendingCopy:
      "Current drinks information and event schedules are not published. Call or WhatsApp to confirm current availability.",
    related: [
      { label: "Restaurant", href: "/restaurant" },
      { label: "Events", href: "/events" },
    ],
  },
  saunaSteam: {
    department: "Sauna & Steam",
    eyebrow: "Wellness / Makerere Kavule",
    title: "A pause in your day.",
    description:
      "Unwind with the Sauna & Steam experience at Costa Rica Breeze in Makerere Kavule. Contact us to confirm current availability.",
    image: getOwnerPhoto("sauna")?.src,
    imageAlt: getOwnerPhoto("sauna")?.alt,
    imageLabel: "Sauna & Steam",
    detailHeading: "Make time to unwind",
    detail:
      "Sauna and steam are part of the leisure offering at Costa Rica Breeze. Reach out before visiting to confirm availability.",
    pendingLabel: "Packages and prices / owner update pending",
    pendingCopy:
      "Package details and prices are awaiting owner confirmation. Call or WhatsApp for current information.",
    related: [
      { label: "Salon & Barbershop", href: "/salon-barbershop" },
      { label: "Car Wash", href: "/car-wash" },
    ],
  },
  salonBarbershop: {
    department: "Salon & Barbershop",
    eyebrow: "Personal care / Makerere Kavule",
    title: "Time for a freshen-up.",
    description:
      "Salon and barbershop services are available at Costa Rica Breeze in Makerere Kavule. Contact us to confirm what is currently offered.",
    image: getOwnerPhoto("salon")?.src,
    imageAlt: getOwnerPhoto("salon")?.alt,
    imageLabel: "Salon & Barbershop",
    detailHeading: "Personal care at the venue",
    detail:
      "Find the salon and barbershop at Costa Rica Breeze on Bombo Road. Please contact the team to check current service availability.",
    pendingLabel: "Services and prices / owner update pending",
    pendingCopy:
      "The service list and prices are awaiting owner confirmation. Call or WhatsApp for current information.",
    related: [
      { label: "Sauna & Steam", href: "/sauna-steam" },
      { label: "Restaurant", href: "/restaurant" },
    ],
  },
  carWash: {
    department: "Car Wash",
    eyebrow: "On the move / Makerere Kavule",
    title: "A cleaner stop along your route.",
    description:
      "Visit the Car Wash at Costa Rica Breeze on Bombo Road in Makerere Kavule. Contact us to check current availability.",
    image: getOwnerPhoto("carWash")?.src,
    imageAlt: getOwnerPhoto("carWash")?.alt,
    imageLabel: "Car Wash",
    detailHeading: "A convenient stop on Bombo Road",
    detail:
      "The car wash is part of the Costa Rica Breeze venue. Get in touch before arriving to confirm availability.",
    pendingLabel: "Packages and prices / owner update pending",
    pendingCopy:
      "The available packages and prices are awaiting owner confirmation. Call or WhatsApp for current information.",
    related: [
      { label: "Restaurant", href: "/restaurant" },
      { label: "Salon & Barbershop", href: "/salon-barbershop" },
    ],
  },
  events: {
    department: "Events",
    eyebrow: "Gatherings / Makerere Kavule",
    title: "Bring your gathering to Costa Rica Breeze.",
    description:
      "Contact our team about event and venue enquiries in Makerere Kavule. Dates, availability and event details are confirmed directly.",
    image: getOwnerPhoto("events")?.src,
    imageAlt: getOwnerPhoto("events")?.alt,
    imageLabel: "Events",
    detailHeading: "A venue for your enquiry",
    detail:
      "Talk to the Costa Rica Breeze team about your event enquiry and the venue. Availability and arrangements are confirmed directly.",
    pendingLabel: "Upcoming events / owner update pending",
    pendingCopy: "Upcoming events will be listed here - call or WhatsApp for venue enquiries.",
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
