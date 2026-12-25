import type { Metadata } from "next";
import "./globals.css";
import { JsonLd } from "@/components/json-ld";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { SiteHeader } from "@/components/layout/site-header";
import { BUSINESS } from "@/lib/site-settings";
import { Analytics } from "@vercel/analytics/next";

export const metadata: Metadata = {
  title: {
    default: "Costa Rica Breeze Leisure Hub | Restaurant, Bar, Sauna & Salon in Kampala",
    template: "%s | Costa Rica Breeze Leisure Hub",
  },
  applicationName: "Costa Rica Breeze Leisure Hub",
  description:
    "Costa Rica Breeze Leisure Hub in Makerere Kavule, Kampala: restaurant, bar, sauna, salon, car wash and events. Call +256 740 517 889 or WhatsApp +256 702 422 156.",
  metadataBase: new URL(BUSINESS.canonicalBaseUrl),
  verification: {
    google: "wmYiK5BuwAv0k87_aNhGMKtkuJ7v5uvJLVg1H-esTHY",
    other: {
      "msvalidate.01": "4F4809BCF9329104820B894A42C8DB35",
    },
  },
  alternates: { canonical: BUSINESS.canonicalBaseUrl },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Costa Rica Breeze Leisure Hub",
    description: "A multi-service hospitality and leisure hub in Makerere Kavule, Kampala, Uganda.",
    url: BUSINESS.canonicalBaseUrl,
    siteName: "Costa Rica Breeze Leisure Hub",
    images: [{ url: "/images/brand/costa-rica-breeze-logo.jpg", width: 1080, height: 1080 }],
    locale: "en_UG",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Costa Rica Breeze Leisure Hub",
    description: "A multi-service hospitality and leisure hub in Makerere Kavule, Kampala, Uganda.",
    images: ["/images/brand/costa-rica-breeze-logo.jpg"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-UG">
      <body className="bg-surface-ivory text-surface-charcoal antialiased">
        <JsonLd />
        <SiteHeader />
        {children}
        <WhatsAppButton />
        <Analytics />
      </body>
    </html>
  );
}
