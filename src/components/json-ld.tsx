import { socialSameAs } from "@/lib/social";

export function JsonLd() {
  const url = process.env.NEXT_PUBLIC_SITE_URL || "https://costa-rica-breeze.vercel.app";
  const logo = new URL("/images/brand/costa-rica-breeze-logo.jpg", url).toString();
  const obj = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: "Costa Rica Breeze Leisure Hub",
    alternateName: "Costa Rica Breeze Leisure Restaurant & Bar",
    description:
      "Multi-service hospitality and leisure hub in Makerere Kavule, Kampala, Uganda, with dining, bar and nightlife, wellness, personal care, vehicle care, and event enquiries.",
    url,
    logo,
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "Makerere Kavule, After Bombo Road Roundabout, Next to Tosha Petrol Station",
      addressLocality: "Kampala",
      addressCountry: "UG",
    },
    hasMap: "https://maps.app.goo.gl/FnsnfMLjBdUXVHpg7",
    telephone: "+256774313967",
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
      { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"], opens: "00:00", closes: "23:59" },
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
