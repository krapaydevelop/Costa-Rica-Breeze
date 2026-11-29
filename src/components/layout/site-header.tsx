import Image from "next/image";
import Link from "next/link";
import { MobileDrawer } from "@/components/layout/mobile-drawer";
import { tokens } from "@/lib/tokens";

const nav = [
  { label: "Home", href: "/" },
  { label: "Restaurant", href: "/restaurant" },
  { label: "Bar & Nightclub", href: "/bar-nightclub" },
  { label: "Sauna & Steam", href: "/sauna-steam" },
  { label: "Salon & Barbershop", href: "/salon-barbershop" },
  { label: "Car Wash", href: "/car-wash" },
  { label: "Events", href: "/events" },
  { label: "Gallery", href: "/gallery" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 bg-white shadow" style={{ color: tokens.colors.charcoal }}>
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
        <Link href="/" className="shrink-0" aria-label="Costa Rica Breeze home">
          <Image
            src="/images/brand/costa-rica-breeze-logo.jpg"
            alt="Costa Rica Breeze - Leisure Restaurant & Bar"
            width={1080}
            height={1080}
            priority
            className="h-11 w-11 object-contain"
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
          <Link href="/contact" className="rounded px-3 py-2 text-sm text-white" style={{ backgroundColor: tokens.colors.gold }}>
            Book Now
          </Link>
          <a href="tel:+256774313967" className="hidden rounded px-3 py-2 text-sm sm:inline-flex" style={{ color: tokens.colors.forest }}>
            Call
          </a>
        </div>
        <MobileDrawer />
      </div>
    </header>
  );
}
