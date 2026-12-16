import Link from "next/link";
import { NAV_LINKS } from "@/lib/nav-links";
import { getTelLink, getWhatsAppLink } from "@/lib/whatsapp";
import { activeSocialLinks } from "@/lib/social";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-surface-charcoal text-surface-ivory">
      <div className="mx-auto grid max-w-6xl gap-8 px-6 py-12 md:grid-cols-4">
        <div>
          <p className="text-lg font-semibold tracking-tight">
            Costa Rica Breeze
          </p>
          <p className="mt-2 text-sm text-surface-ivory/70">
            Multi-service hospitality and leisure hub in Makerere Kavule, Kampala, Uganda.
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
            <li>Makerere Kavule, Bombo Road, next to Tosha Petrol Station, Kampala, Uganda</li>
            <li>
              <a href={getTelLink()} className="hover:text-accent-gold">
                +256 774 313 967
              </a>
            </li>
            <li>
              <a
                href={getWhatsAppLink("General")}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent-gold"
              >
                WhatsApp us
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
          <p>© {year} Costa Rica Breeze Leisure Restaurant &amp; Bar</p>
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
          Designed &amp; Engineered by{" "}
          <a
            href="https://www.instagram.com/fizokratelity/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-surface-ivory/80 underline decoration-surface-ivory/40 underline-offset-4 hover:text-white"
          >
            Amiine Faisal
          </a>
        </p>
      </div>
    </footer>
  );
}
