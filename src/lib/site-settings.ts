/** Public business facts confirmed by management. Keep shared contact values here. */
export const BUSINESS = {
  name: "Costa Rica Breeze Leisure Hub",
  longName: "Costa Rica Breeze Leisure Hub — Restaurant, Bar, Sauna, Salon & Car Wash",
  addressLine1: "Makerere Kavule, Bombo Road, next to Tosha Petrol Station",
  addressLine2: "Kampala, Uganda",
  addressFull: "Makerere Kavule, Bombo Road, next to Tosha Petrol Station, Kampala, Uganda",
  addressShort: "Makerere Kavule, Bombo Road, Kampala",
  email: "manager@costaricabreeze.club",
  emailMailto: "mailto:manager@costaricabreeze.club",
  contactEmail: "manager@costaricabreeze.club",
  contactMailto: "mailto:manager@costaricabreeze.club",
  phoneDisplay: "+256 740 517889",
  phoneE164: "+256740517889",
  phoneUri: "tel:+256740517889",
  whatsappDisplay: "+256 702 422 156",
  whatsappE164: "+256702422156",
  whatsappUri: "https://wa.me/256702422156",
  hoursDisplay: "Open 24 hours, every day",
  isOpen24Hours: true,
  openingHoursSchema: [
    { dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], opens: "00:00", closes: "23:59" },
  ],
  dpoEmail: "fizo@costaricabreeze.club",
  dpoMailto: "mailto:fizo@costaricabreeze.club",
  social: {
    instagram: "https://www.instagram.com/costaricabreezerestaurant/",
    tiktok: "https://www.tiktok.com/@costaricabreezeleisure",
  },
  primaryDomain: "https://www.costaricabreeze.club",
  canonicalBaseUrl: "https://www.costaricabreeze.club",
} as const;

export function getCanonicalUrl(path = ""): string {
  return new URL(path.replace(/^\/?/, "/"), `${BUSINESS.canonicalBaseUrl}/`).toString();
}

export function getWhatsAppUri(message?: string): string {
  return message
    ? `${BUSINESS.whatsappUri}?text=${encodeURIComponent(message)}`
    : BUSINESS.whatsappUri;
}

export function getCallUri(): string {
  return BUSINESS.phoneUri;
}

export function getDpoMailto(): string {
  return BUSINESS.dpoMailto;
}
