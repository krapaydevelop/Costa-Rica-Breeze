import type { Metadata } from "next";
import "./globals.css";
import { JsonLd } from "@/components/json-ld";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { SiteHeader } from "@/components/layout/site-header";

export const metadata: Metadata = {
  title: "Costa Rica Breeze Leisure Restaurant & Bar",
  description:
    "Discover Costa Rica Breeze Leisure Restaurant & Bar, your destination for dining, drinks, entertainment and leisure in Makerere Kavule, Kampala.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-surface-ivory text-surface-charcoal antialiased">
        <JsonLd />
        <SiteHeader />
        {children}
        <WhatsAppButton />
      </body>
    </html>
  );
}
