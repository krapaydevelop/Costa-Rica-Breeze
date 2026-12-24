/** Public business facts confirmed by management. Keep shared contact values here. */
export const BUSINESS = {
  name: "Costa Rica Breeze Leisure Hub",
  longName: "Costa Rica Breeze Leisure Hub — Restaurant, Bar, Sauna, Salon & Car Wash",
  addressLine1: "Makerere Kavule, Bombo Road, next to Tosha Petrol Station",
  addressLine2: "Kampala, Uganda",
  addressFull: "Makerere Kavule, Bombo Road, next to Tosha Petrol Station, Kampala, Uganda",
  addressShort: "Makerere Kavule, Bombo Road, Kampala",
  phoneDisplay: "+256 702 422 156",
  phoneE164: "+256702422156",
  phoneUri: "tel:+256702422156",
  whatsappDisplay: "+256 740 517 889",
  whatsappE164: "+256740517889",
  whatsappUri: "https://wa.me/256740517889",
  hoursDisplay: "Open 24 hours, every day",
  isOpen24Hours: true,
  openingHoursSchema: [
    { dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], opens: "00:00", closes: "23:59" },
  ],
  email: "costaricabreeze05@gmail.com",
  emailMailto: "mailto:costaricabreeze05@gmail.com",
  dpoEmail: "costaricabreeze05@gmail.com",
  dpoMailto: "mailto:costaricabreeze05@gmail.com",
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
