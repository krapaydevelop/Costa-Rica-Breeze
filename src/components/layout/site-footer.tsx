import Link from "next/link";
import { NAV_LINKS } from "@/lib/nav-links";
import { getTelLink, getWhatsAppLink } from "@/lib/whatsapp";
import { activeSocialLinks } from "@/lib/social";
import { BUSINESS } from "@/lib/site-settings";
import { CallLink, WhatsAppLink } from "@/components/analytics/tracked-links";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-surface-charcoal text-surface-ivory">
      <div className="mx-auto grid max-w-6xl gap-8 px-6 py-12 md:grid-cols-4">
        <div>
          <p className="text-lg font-semibold tracking-tight">
            {BUSINESS.name}
          </p>
          <p className="mt-2 text-sm text-surface-ivory/70">
            Multi-service hospitality and leisure hub in {BUSINESS.addressLine2}.
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-accent-gold">
            Quick links
          </p>
          <ul className="mt-3 space-y-2 text-sm">
            {NAV_LINKS.slice(0, 5).map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-accent-gold">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-accent-gold">
            Services
          </p>
          <ul className="mt-3 space-y-2 text-sm">
            {NAV_LINKS.slice(1, 7).map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-accent-gold">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-accent-gold">
            Contact
          </p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>{BUSINESS.addressFull}</li>
            <li>{BUSINESS.hoursDisplay}</li>
            <li>
              <CallLink href={getTelLink()} location="footer" className="hover:text-accent-gold">
                {BUSINESS.phoneDisplay}
              </CallLink>
            </li>
            <li>
              <WhatsAppLink
                href={getWhatsAppLink("General")}
                location="footer"
                className="hover:text-accent-gold"
              >
                WhatsApp us
              </WhatsAppLink>
            </li>
            <li>
              <a href={BUSINESS.emailMailto} className="break-all hover:text-accent-gold">
                {BUSINESS.email}
              </a>
            </li>
            {activeSocialLinks().map((s) => (
              <li key={s.platform}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="hover:text-accent-gold">
                  {s.platform}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-surface-ivory/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-6 py-4 text-xs text-surface-ivory/60 sm:flex-row">
          <p>© {year} Costa Rica Breeze Leisure Hub</p>
          <div className="flex gap-4">
            <Link href="/privacy" className="hover:text-accent-gold">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-accent-gold">
              Terms of Service
            </Link>
          </div>
        </div>
        <p className="mx-auto mt-0 max-w-6xl px-6 pb-5 text-sm text-surface-ivory/70">
          Designed &amp; Engineered by <span className="font-semibold text-surface-ivory">Krapay Tech</span>
        </p>
      </div>
    </footer>
  );
}
