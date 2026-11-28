export type PlaceholderImageKey =
  | "hero"
  | "intro"
  | "restaurant"
  | "barNightclub"
  | "saunaSteam"
  | "salonBarbershop"
  | "carWash"
  | "gallery1"
  | "gallery2"
  | "gallery3";

export const PLACEHOLDER_IMAGES: Record<PlaceholderImageKey, string> = {
  hero: "/images/placeholders/hero-exterior.jpg",
  intro: "/images/placeholders/intro-interior.jpg",
  restaurant: "/images/placeholders/dept-restaurant.jpg",
  barNightclub: "/images/placeholders/dept-bar-nightclub.jpg",
  saunaSteam: "/images/placeholders/dept-sauna-steam.jpg",
  salonBarbershop: "/images/placeholders/dept-salon-barbershop.jpg",
  carWash: "/images/placeholders/dept-car-wash.jpg",
  gallery1: "/images/placeholders/gallery-01.jpg",
  gallery2: "/images/placeholders/gallery-02.jpg",
  gallery3: "/images/placeholders/gallery-03.jpg",
};

export function placeholderImage(key: PlaceholderImageKey): string {
  return PLACEHOLDER_IMAGES[key];
}
