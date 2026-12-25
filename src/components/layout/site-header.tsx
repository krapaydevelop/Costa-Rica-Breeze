import Image from "next/image";
import Link from "next/link";
import { MobileDrawer } from "@/components/layout/mobile-drawer";
import { tokens } from "@/lib/tokens";
import { BUSINESS } from "@/lib/site-settings";
import { CallLink } from "@/components/analytics/tracked-links";

const nav = [
  { label: "Home", href: "/" },
  { label: "Restaurant", href: "/restaurant" },
  { label: "Bar & Nightclub", href: "/bar-nightclub" },
  { label: "Sauna & Steam", href: "/sauna-steam" },
  { label: "Salon & Barbershop", href: "/salon-barbershop" },
  { label: "Car Wash", href: "/car-wash" },
  { label: "Events", href: "/events" },
  { label: "Updates", href: "/updates" },
  { label: "Gallery", href: "/gallery" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 bg-[#033337] shadow" style={{ color: "white" }}>
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
        <Link href="/" className="flex shrink-0 items-center gap-2" aria-label="Costa Rica Breeze — Home">
          <Image
            src="/images/brand/costa-rica-breeze-logo.jpg"
            alt="Costa Rica Breeze"
            width={1080}
            height={1080}
            priority
            className="h-8 w-auto object-contain md:h-10"
          />
        </Link>
        <nav className="hidden gap-4 xl:flex">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="text-sm hover:underline">
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex gap-2">
          <Link href="/contact" className="rounded px-3 py-2 text-sm font-semibold text-brand-emerald" style={{ backgroundColor: tokens.colors.gold }}>
            Book Now
          </Link>
          <CallLink href={BUSINESS.phoneUri} location="header" className="hidden rounded px-3 py-2 text-sm text-white sm:inline-flex">
            Call
          </CallLink>
        </div>
        <MobileDrawer />
      </div>
    </header>
  );
}
