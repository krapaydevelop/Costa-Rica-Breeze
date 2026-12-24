import { BUSINESS, getCallUri, getWhatsAppUri } from "@/lib/site-settings";

export const PRIMARY_PHONE = BUSINESS.phoneDisplay;
export const WHATSAPP_NUMBER = BUSINESS.whatsappE164;
export const TEL_LINK = getCallUri();

export type Department =
  | "Restaurant"
  | "Bar & Nightclub"
  | "Sauna & Steam"
  | "Salon & Barbershop"
  | "Car Wash"
  | "Events"
  | "General";

const messages: Record<Department, string> = {
  Restaurant:
    "Hello Costa Rica Breeze, I would like to enquire about making a restaurant reservation.",
  "Bar & Nightclub":
    "Hello Costa Rica Breeze, I would like to enquire about your bar and nightlife experience.",
  "Sauna & Steam":
    "Hello Costa Rica Breeze, I would like to enquire about your sauna and steam services.",
  "Salon & Barbershop":
    "Hello Costa Rica Breeze, I would like to enquire about your salon and barbershop services.",
  "Car Wash":
    "Hello Costa Rica Breeze, I would like to enquire about your car wash services.",
  Events:
    "Hello Costa Rica Breeze, I would like to enquire about hosting an event at your venue.",
  General: "Hello Costa Rica Breeze Leisure Hub, I would like to make an enquiry about your services.",
};

export function getWhatsAppLink(
  department: Department = "General",
  context?: string
): string {
  const base = messages[department];
  const text = context ? `${base} ${context}` : base;
  return getWhatsAppUri(text);
}

export function getTelLink(): string {
  return TEL_LINK;
}
