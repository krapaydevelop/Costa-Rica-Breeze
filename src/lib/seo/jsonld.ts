import type {
  RestaurantJsonLdInput,
  OrganizationJsonLdInput,
  WebSiteJsonLdInput,
  BreadcrumbJsonLdInput,
} from "./schema";

export function buildRestaurantJsonLd(input: RestaurantJsonLdInput): Record<string, unknown> {
  const obj: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: input.name,
    url: input.url,
    description: input.description,
  };
  if (input.image) obj.image = input.image;
  if (input.openingHoursSpecification) obj.openingHoursSpecification = input.openingHoursSpecification.map((s) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: s.dayOfWeek,
    opens: s.opens,
    closes: s.closes,
  }));
  if (input.sameAs) obj.sameAs = input.sameAs;
  return obj;
}

export function buildOrganizationJsonLd(input: OrganizationJsonLdInput): Record<string, unknown> {
  const obj: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: input.name,
    url: input.url,
  };
  if (input.logo) obj.logo = input.logo;
  if (input.sameAs) obj.sameAs = input.sameAs;
  return obj;
}

export function buildWebSiteJsonLd(input: WebSiteJsonLdInput): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: input.name,
    url: input.url,
  };
}

export function buildBreadcrumbJsonLd(input: BreadcrumbJsonLdInput): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: input.items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function buildGraphJsonLd(
  restaurant: RestaurantJsonLdInput,
  org: OrganizationJsonLdInput,
  site: WebSiteJsonLdInput
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildRestaurantJsonLd(restaurant),
      buildOrganizationJsonLd(org),
      buildWebSiteJsonLd(site),
    ],
  };
}
