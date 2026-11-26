const DEPARTMENT_NAMES: Record<string, string> = {
  restaurant: "Restaurant",
  "bar-nightclub": "Bar & Nightclub",
  "sauna-steam": "Sauna & Steam",
  "salon-barbershop": "Salon & Barbershop",
  "car-wash": "Car Wash",
  events: "Events",
};

export function departmentNameFromSlug(slug: string | undefined | null): string | null {
  if (!slug) return null;
  return DEPARTMENT_NAMES[slug] ?? null;
}

export function applyDepartmentPrefix(
  slug: string | undefined | null,
  subject: string | undefined | null
): string {
  const name = departmentNameFromSlug(slug);
  const trimmed = (subject ?? "").trim();
  if (!name) return trimmed;
  if (!trimmed) return name;
  return `${name}: ${trimmed}`;
}
