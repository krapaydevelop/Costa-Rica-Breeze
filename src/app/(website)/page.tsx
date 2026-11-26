import { getSiteSettings } from "@/lib/site-settings";
import { BookingForm } from "@/components/booking/booking-form";
import { getTelLink, getWhatsAppLink } from "@/lib/whatsapp";

export const revalidate = 0;

export default async function HomePage() {
  const settings = await getSiteSettings();
  return (
    <main>
      <header className="bg-brand-emerald text-surface-ivory">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <p className="text-sm uppercase tracking-widest text-accent-gold">
            Makerere Kavule · Bombo Road · Kampala
          </p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-6xl">
            {settings.display_name}
          </h1>
          <p className="mt-6 max-w-2xl text-lg">{settings.hero_description}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={getTelLink()}
              className="rounded bg-accent-gold px-6 py-3 font-medium text-brand-emerald hover:bg-accent-amber"
            >
              Call {settings.phone}
            </a>
            <a
              href={getWhatsAppLink("General")}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded border border-surface-ivory px-6 py-3 font-medium hover:bg-surface-ivory hover:text-brand-emerald"
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="text-3xl font-semibold tracking-tight">
          {settings.hero_heading}
        </h2>
        <p className="mt-4 max-w-3xl text-lg text-surface-charcoal/80">
          {settings.description}
        </p>
        <p className="mt-4 text-sm text-surface-charcoal/60">{settings.address}</p>
      </section>

      <section id="book" className="bg-surface-charcoal text-surface-ivory">
        <div className="mx-auto max-w-2xl px-6 py-16">
          <h2 className="text-3xl font-semibold tracking-tight">Make an Enquiry</h2>
          <p className="mt-2">
            Send us a request and we will get back to you. You can also call{" "}
            {settings.phone} or WhatsApp us directly.
          </p>
          <BookingForm />
        </div>
      </section>
    </main>
  );
}
