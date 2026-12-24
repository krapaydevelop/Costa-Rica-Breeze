import Link from "next/link";
import { getTelLink, getWhatsAppLink } from "@/lib/whatsapp";
import { BUSINESS } from "@/lib/site-settings";

export function ContactCta() {
  return (
    <section className="bg-brand-emerald text-surface-ivory">
      <div className="mx-auto max-w-6xl px-6 py-16 text-center">
        <h2 className="text-3xl font-semibold tracking-tight">Contact &amp; Booking</h2>
        <p className="mt-4 text-2xl font-bold">{BUSINESS.phoneDisplay}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a
            href={getTelLink()}
            className="rounded bg-accent-gold px-6 py-3 text-sm font-medium text-brand-emerald hover:bg-accent-amber"
          >
            Call Now
          </a>
          <a
            href={getWhatsAppLink("General")}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded border border-surface-ivory px-6 py-3 text-sm font-medium hover:bg-surface-ivory hover:text-brand-emerald"
          >
            WhatsApp Us
          </a>
          <Link
            href="/contact"
            className="rounded border border-surface-ivory px-6 py-3 text-sm font-medium hover:bg-surface-ivory hover:text-brand-emerald"
          >
            Make an Enquiry
          </Link>
        </div>
      </div>
    </section>
  );
}
