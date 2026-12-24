export const dynamic = "force-dynamic";
import { ContactForm } from "@/components/contact/contact-form";
import { getFaqs } from "@/lib/content/faqs";
import { FaqList } from "@/components/faqs/faq-list";
import { DpoLink } from "@/components/dpo-link";
import type { Metadata } from "next";
import { BUSINESS } from "@/lib/site-settings";
import { getTelLink, getWhatsAppLink } from "@/lib/whatsapp";
import { getPublicPageMetadata } from "@/lib/seo/metadata";
import { PageJsonLd } from "@/components/page-json-ld";
import { CallLink, WhatsAppLink } from "@/components/analytics/tracked-links";

const contactTitle = "Contact Costa Rica Breeze Leisure Hub | Kampala, Uganda";
export const metadata: Metadata = getPublicPageMetadata({
  title: contactTitle,
  description: "Call, WhatsApp or send a reservation and general enquiry to Costa Rica Breeze Leisure Hub in Makerere Kavule, Kampala. The venue is open 24 hours daily.",
  path: "/contact",
});

export default async function ContactPage() {
  const faqs = await getFaqs();
  return (
    <main className="mx-auto max-w-6xl px-6 py-16">
      <PageJsonLd title={contactTitle} path="/contact" />
      <h1 className="text-4xl font-bold tracking-tight">Contact</h1>
      <p className="mt-4 text-lg text-surface-charcoal/80">
        General enquiries and reservation requests may be sent using the form. Telephone contact is available at {BUSINESS.phoneDisplay}; WhatsApp enquiries can be sent directly to Costa Rica Breeze Leisure Hub. {BUSINESS.hoursDisplay}.
      </p>
      <div className="mt-5 flex flex-wrap gap-3">
        <CallLink location="contact" className="inline-flex min-h-11 items-center bg-brand-emerald px-5 py-3 text-sm font-semibold text-white" href={getTelLink()}>Call {BUSINESS.phoneDisplay}</CallLink>
        <WhatsAppLink location="contact" className="inline-flex min-h-11 items-center border border-brand-emerald px-5 py-3 text-sm font-semibold text-brand-emerald" href={getWhatsAppLink("General")}>WhatsApp {BUSINESS.whatsappDisplay}</WhatsAppLink>
      </div>
      <address className="mt-6 grid gap-4 not-italic sm:grid-cols-2">
        <div className="border-l-2 border-accent-gold pl-4">
          <p className="text-xs font-bold uppercase tracking-wider text-brand-emerald">Email</p>
          <a className="mt-1 inline-block break-all font-semibold text-brand-emerald underline decoration-accent-gold underline-offset-4" href={BUSINESS.emailMailto}>{BUSINESS.email}</a>
        </div>
        <div className="border-l-2 border-accent-gold pl-4">
          <p className="text-xs font-bold uppercase tracking-wider text-brand-emerald">Visit</p>
          <p className="mt-1 text-sm leading-6 text-surface-charcoal/80">{BUSINESS.addressFull}</p>
        </div>
      </address>
      <div className="mt-8 max-w-2xl">
        <ContactForm />
      </div>
      {faqs.length > 0 && (
        <section className="mt-12">
          <h2 className="text-2xl font-semibold tracking-tight">Frequently Asked Questions</h2>
          <FaqList items={faqs} />
        </section>
      )}
      <p className="mt-4"><DpoLink /></p>
    </main>
  );
}
