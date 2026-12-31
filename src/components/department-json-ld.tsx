import { BUSINESS, getCanonicalUrl } from "@/lib/site-settings";
import { socialSameAs } from "@/lib/social";
import type { DepartmentExperienceConfig } from "@/components/department-experience-page";

const schemaTypes: Record<DepartmentExperienceConfig["department"], string> = {
  Restaurant: "Restaurant",
  "Bar & Nightclub": "BarOrPub",
  "Sauna & Steam": "HealthAndBeautyBusiness",
  "Salon & Barbershop": "HairSalon",
  "Car Wash": "AutoWash",
  Events: "EventVenue",
  General: "LocalBusiness",
};

const paths: Record<DepartmentExperienceConfig["department"], string> = {
  Restaurant: "/restaurant",
  "Bar & Nightclub": "/bar-nightclub",
  "Sauna & Steam": "/sauna-steam",
  "Salon & Barbershop": "/salon-barbershop",
  "Car Wash": "/car-wash",
  Events: "/events",
  General: "/",
};

export function DepartmentJsonLd({ experience }: { experience: DepartmentExperienceConfig }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": schemaTypes[experience.department],
    name: `${BUSINESS.name} — ${experience.department}`,
    description: experience.description,
    url: getCanonicalUrl(paths[experience.department]),
    ...(experience.image ? { image: getCanonicalUrl(experience.image) } : {}),
    telephone: BUSINESS.phoneE164,
    email: BUSINESS.contactEmail,
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS.addressLine1,
      addressLocality: "Kampala",
      addressCountry: "UG",
    },
    openingHoursSpecification: BUSINESS.openingHoursSchema.map((hours) => ({
      "@type": "OpeningHoursSpecification",
      ...hours,
    })),
    sameAs: socialSameAs(),
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}
