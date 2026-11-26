import type { Metadata } from "next";
import "./globals.css";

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
        {children}
      </body>
    </html>
  );
}
