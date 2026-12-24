"use client";

import { getWhatsAppLink } from "@/lib/whatsapp";
import { WhatsAppLink } from "@/components/analytics/tracked-links";
import { usePathname } from "next/navigation";

export function WhatsAppButton() {
  const pathname = usePathname();
  // The wellness menu has an enquiry link on every treatment card. Hide the
  // global floating control there so it cannot cover a price or description.
  if (pathname === "/sauna-steam") return null;

  return (
    <WhatsAppLink
      href={getWhatsAppLink("General")}
      location="floating"
      aria-label="Chat with Costa Rica Breeze on WhatsApp"
      className="fixed bottom-[calc(env(safe-area-inset-bottom)+1rem)] right-4 z-50 inline-flex min-h-12 min-w-12 items-center justify-center gap-2 rounded-full bg-brand-emerald px-3 py-3 text-white shadow-lg transition-colors hover:bg-brand-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-emerald focus-visible:ring-offset-2 sm:right-6 sm:px-4"
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 fill-current">
        <path d="M12.04 2a9.9 9.9 0 0 0-8.48 15.02L2 22l5.14-1.5A9.92 9.92 0 1 0 12.04 2Zm0 18.02a8.1 8.1 0 0 1-4.13-1.13l-.3-.18-3.05.89.91-2.97-.2-.31A8.1 8.1 0 1 1 12.04 20Zm4.45-6.07c-.24-.12-1.43-.7-1.65-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-.24-.12-1.02-.38-1.94-1.2-.72-.64-1.2-1.43-1.34-1.67-.14-.24-.02-.37.1-.49.1-.1.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.47-.4-.4-.54-.4h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.69 2.58 4.1 3.62.57.24 1.02.39 1.37.5.58.18 1.1.15 1.51.09.46-.07 1.43-.58 1.63-1.14.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28Z" />
      </svg>
      <span className="hidden sm:inline">WhatsApp</span>
    </WhatsAppLink>
  );
}
