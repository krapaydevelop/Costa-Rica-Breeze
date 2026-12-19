export const dynamic = "force-dynamic";
import { ContactForm } from "@/components/contact/contact-form";
import { getFaqs } from "@/lib/content/faqs";
import { FaqList } from "@/components/faqs/faq-list";
import { DpoLink } from "@/components/dpo-link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Costa Rica Breeze Leisure Hub | Kampala",
  description:
    "Telephone, WhatsApp, reservation and general enquiry details for Costa Rica Breeze Leisure Hub in Makerere Kavule, Kampala.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage() {
  const faqs = await getFaqs();
  return (
    <main className="mx-auto max-w-6xl px-6 py-16">
      <h1 className="text-4xl font-bold tracking-tight">Contact</h1>
      <p className="mt-4 text-lg text-surface-charcoal/80">
        General enquiries and reservation requests may be sent using the form. Telephone contact is available at +256 740 517 889; WhatsApp enquiries can be sent directly to Costa Rica Breeze Leisure Hub.
      </p>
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
