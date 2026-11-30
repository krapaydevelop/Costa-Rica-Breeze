export const dynamic = "force-dynamic";
import { ContactForm } from "@/components/contact/contact-form";
import { getFaqs } from "@/lib/content/faqs";
import { FaqList } from "@/components/faqs/faq-list";
import { DpoLink } from "@/components/dpo-link";

export default async function ContactPage() {
  const faqs = await getFaqs();
  return (
    <main className="mx-auto max-w-6xl px-6 py-16">
      <h1 className="text-4xl font-bold tracking-tight">Contact</h1>
      <p className="mt-4 text-lg text-surface-charcoal/80">
        Send us an enquiry and we will get back to you. You can also call
        +256 774 313 967 or WhatsApp us directly.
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
