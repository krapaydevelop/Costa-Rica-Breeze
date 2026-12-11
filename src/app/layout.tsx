import type { Metadata } from "next";
import "./globals.css";
import { JsonLd } from "@/components/json-ld";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { SiteHeader } from "@/components/layout/site-header";

export const metadata: Metadata = {
  authors: [{ name: "Amiine Faisal", url: "https://www.instagram.com/fizokratelity/" }],
  creator: "Amiine Faisal",
  publisher: "Amiine Faisal",
  title: "Costa Rica Breeze Leisure Restaurant & Bar",
  description:
    "Discover Costa Rica Breeze Leisure Restaurant & Bar, your destination for dining, drinks, entertainment and leisure in Makerere Kavule, Kampala.",
  metadataBase: new URL("https://costa-rica-breeze.vercel.app"),
  verification: {
    google: "wmYiK5BuwAv0k87_aNhGMKtkuJ7v5uvJLVg1H-esTHY",
    other: {
      "msvalidate.01": "4F4809BCF9329104820B894A42C8DB35",
    },
  },
  openGraph: {
    title: "Costa Rica Breeze Leisure Restaurant & Bar",
    description: "Restaurant, bar, sauna, salon, car wash and events in Makerere Kavule, Kampala.",
    url: "https://costa-rica-breeze.vercel.app",
    siteName: "Costa Rica Breeze",
    images: [{ url: "/images/brand/costa-rica-breeze-logo.jpg", width: 1080, height: 1080 }],
    locale: "en_UG",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Costa Rica Breeze Leisure Restaurant & Bar",
    description: "Restaurant, bar, sauna, salon, car wash and events in Makerere Kavule, Kampala.",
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
      </body>
    </html>
  );
}
