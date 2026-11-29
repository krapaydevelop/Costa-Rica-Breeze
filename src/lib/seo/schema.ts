export interface OpeningHoursSpec {
  dayOfWeek: string[];
  opens: string;
  closes: string;
}

export interface RestaurantJsonLdInput {
  name: string;
  url: string;
  description: string;
  image?: string;
  openingHoursSpecification?: OpeningHoursSpec[];
  sameAs?: string[];
}

export interface OrganizationJsonLdInput {
  name: string;
  url: string;
  logo?: string;
  sameAs?: string[];
}

export interface WebSiteJsonLdInput {
  name: string;
  url: string;
}

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export interface BreadcrumbJsonLdInput {
  items: BreadcrumbItem[];
}
