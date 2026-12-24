import { track } from "@vercel/analytics";

export type AnalyticsService =
  | "restaurant"
  | "bar_nightclub"
  | "sauna_steam"
  | "salon_barbershop"
  | "car_wash"
  | "events";

export type AnalyticsLinkLocation =
  | "header"
  | "footer"
  | "homepage"
  | "contact"
  | "service"
  | "floating"
  | "form_fallback";

export type GalleryCategory =
  | "all"
  | "restaurant"
  | "food"
  | "bar"
  | "sauna"
  | "salon"
  | "carWash"
  | "events"
  | "venue";

export type AnalyticsEvent =
  | "tel_click"
  | "whatsapp_click"
  | "form_submit_success"
  | "form_submit_error"
  | "directions_click"
  | "service_page_view"
  | "menu_view"
  | "gallery_open"
  | "gallery_filter";

type EventParams = {
  tel_click: { location: AnalyticsLinkLocation; service?: AnalyticsService };
  whatsapp_click: { location: AnalyticsLinkLocation; service?: AnalyticsService };
  form_submit_success: { form: "booking" | "contact" };
  form_submit_error: {
    form: "booking" | "contact";
    reason: "rejected" | "unavailable" | "network";
  };
  directions_click: { location: "homepage" };
  service_page_view: { service: AnalyticsService };
  menu_view: { category: "restaurant" | "bar" };
  gallery_open: { category: GalleryCategory };
  gallery_filter: { category: GalleryCategory };
};

/**
 * Send only coarse, non-identifying context. Never pass form content,
 * names, phone numbers, email addresses, or free text to analytics.
 */
export function trackEvent<EventName extends AnalyticsEvent>(
  name: EventName,
  params: EventParams[EventName],
) {
  if (typeof window === "undefined") return;
  track(name, params);
}
