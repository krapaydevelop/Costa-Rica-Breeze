export type AnalyticsEvent =
  | "generate_lead"
  | "submit_restaurant_booking"
  | "submit_sauna_enquiry"
  | "submit_salon_booking"
  | "submit_car_wash_booking"
  | "submit_event_enquiry"
  | "click_whatsapp"
  | "click_phone"
  | "click_directions"
  | "view_menu"
  | "view_menu_category";

type EventParams = Record<string, string | number> & { email?: never; phone?: never; name?: never };

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackEvent(name: AnalyticsEvent, params: EventParams = {}) {
  if (typeof window === "undefined") return;
  const gaId = process.env.NEXT_PUBLIC_GA_ID;
  if (!gaId) return;
  if (window.gtag) {
    window.gtag("event", name, params);
  }
}

export function useTrackEvent(name: AnalyticsEvent) {
  return () => trackEvent(name);
}
