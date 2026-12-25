import type { Metadata } from "next";
import "./globals.css";
import { JsonLd } from "@/components/json-ld";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { SiteHeader } from "@/components/layout/site-header";
import { BUSINESS } from "@/lib/site-settings";
import { Analytics } from "@vercel/analytics/next";

export const metadata: Metadata = {
  authors: [{ name: "Amiine Faisal", url: "https://www.instagram.com/fizokratelity/" }],
  creator: "Amiine Faisal",
  publisher: "Amiine Faisal",
  title: "Costa Rica Breeze Leisure Hub",
  applicationName: "Costa Rica Breeze Leisure Hub",
  description:
    "Discover Costa Rica Breeze Leisure Hub in Makerere Kavule, Kampala: restaurant, bar and nightlife, wellness, salon, car wash and event enquiries.",
  metadataBase: new URL(BUSINESS.canonicalBaseUrl),
  verification: {
    google: "wmYiK5BuwAv0k87_aNhGMKtkuJ7v5uvJLVg1H-esTHY",
    other: {
      "msvalidate.01": "4F4809BCF9329104820B894A42C8DB35",
    },
  },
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
