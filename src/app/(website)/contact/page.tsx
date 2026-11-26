import { ContactForm } from "@/components/contact/contact-form";

export default function ContactPage() {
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
    </main>
  );
}
