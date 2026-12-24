import { socialSameAs } from "@/lib/social";
import { BUSINESS } from "@/lib/site-settings";

export function JsonLd() {
  const url = BUSINESS.canonicalBaseUrl;
  const logo = new URL("/images/brand/costa-rica-breeze-logo.jpg", url).toString();
  const obj = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: BUSINESS.name,
    description:
      "Multi-service hospitality and leisure hub in Makerere Kavule, Kampala, Uganda, with dining, bar and nightlife, wellness, personal care, vehicle care, and event enquiries.",
    url,
    logo,
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS.addressLine1,
      addressLocality: "Kampala",
      addressCountry: "UG",
    },
    hasMap: "https://maps.app.goo.gl/FnsnfMLjBdUXVHpg7",
    telephone: BUSINESS.phoneE164,
    geo: {
      "@type": "GeoCoordinates",
      latitude: 0.3444968,
      longitude: 32.5690576,
    },
    areaServed: {
      "@type": "City",
      name: "Kampala",
    },
    openingHoursSpecification: [
      ...BUSINESS.openingHoursSchema.map((hours) => ({ "@type": "OpeningHoursSpecification", ...hours })),
    ],
    servesCuisine: ["Ugandan", "Continental"],
    amenityFeature: [
      { "@type": "LocationFeatureSpecification", name: "Indoor seating" },
      { "@type": "LocationFeatureSpecification", name: "Outdoor seating" },
      { "@type": "LocationFeatureSpecification", name: "Live entertainment" },
      { "@type": "LocationFeatureSpecification", name: "Sports screenings" },
    ],
    sameAs: socialSameAs(),
  };
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(obj) }} />
  );
}
