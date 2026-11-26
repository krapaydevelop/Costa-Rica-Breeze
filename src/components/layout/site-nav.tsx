import Link from "next/link";
import { NAV_LINKS } from "@/lib/nav-links";
import { MobileDrawer } from "@/components/layout/mobile-drawer";

export function SiteNav() {
  return (
    <header className="bg-brand-emerald text-surface-ivory">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-lg font-semibold tracking-tight">
          Costa Rica Breeze
        </Link>
        <ul className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-sm font-medium hover:text-accent-gold"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <Link
          href="/contact"
          className="hidden rounded bg-accent-gold px-4 py-2 text-sm font-medium text-brand-emerald hover:bg-accent-amber md:inline-block"
        >
          Book Now
        </Link>
        <MobileDrawer />
      </nav>
    </header>
  );
}
