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

const contactTitle = "Contact Costa Rica Breeze Leisure Hub | Kampala";
export const metadata: Metadata = getPublicPageMetadata({
  title: contactTitle,
  description: "Telephone, WhatsApp, reservation and general enquiry details for Costa Rica Breeze Leisure Hub in Makerere Kavule, Kampala.",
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
        <a className="inline-flex min-h-11 items-center bg-brand-emerald px-5 py-3 text-sm font-semibold text-white" href={getTelLink()}>Call {BUSINESS.phoneDisplay}</a>
        <a className="inline-flex min-h-11 items-center border border-brand-emerald px-5 py-3 text-sm font-semibold text-brand-emerald" href={getWhatsAppLink("General")} target="_blank" rel="noopener noreferrer">WhatsApp {BUSINESS.whatsappDisplay}</a>
        <a className="inline-flex min-h-11 items-center border border-brand-emerald px-5 py-3 text-sm font-semibold text-brand-emerald" href={BUSINESS.contactMailto}>Email {BUSINESS.contactEmail}</a>
      </div>
      <div className="mt-8 max-w-2xl">
        <ContactForm />
      </div>
      {faqs.length > 0 && (
        <section className="mt-12">
          <h2 className="text-2xl font-semibold tracking-tight">Frequently Asked Questions</h2>
          <FaqList items={faqs} />
        </section>
      )}
      <p className="mt-4">Data Protection Officer: <DpoLink /></p>
    </main>
  );
}
