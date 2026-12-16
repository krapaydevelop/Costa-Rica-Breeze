import type { Metadata } from "next";
import { getSiteSettings } from "@/lib/site-settings";
import Link from "next/link";
import { DpoLink } from "@/components/dpo-link";

export const metadata: Metadata = {
  title: "About Costa Rica Breeze Leisure Hub | Makerere, Kampala",
  description:
    "Overview of Costa Rica Breeze Leisure Hub, a multi-service hospitality and leisure hub in Makerere Kavule, Kampala, Uganda.",
  alternates: { canonical: "/about" },
};

export default async function AboutPage() {
  const settings = await getSiteSettings();
  const departments = [
    { name: "Restaurant", href: "/restaurant" },
    { name: "Bar & Nightclub", href: "/bar-nightclub" },
    { name: "Sauna & Steam", href: "/sauna-steam" },
    { name: "Salon & Barbershop", href: "/salon-barbershop" },
    { name: "Car Wash", href: "/car-wash" },
    { name: "Events", href: "/events" },
  ];
  return (
    <main className="mx-auto max-w-6xl px-6 py-16">
      <h1 className="text-4xl font-bold tracking-tight">{settings.display_name}</h1>
      <section className="mt-8">
        <h2 className="text-2xl font-semibold tracking-tight">Overview</h2>
        <p className="mt-4 text-lg text-surface-charcoal/80">
          {settings.description}
        </p>
      </section>
      <section className="mt-12">
        <h2 className="text-2xl font-semibold tracking-tight">Services and facilities</h2>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {departments.map((d) => (
            <li key={d.href}>
              <Link href={d.href} className="text-brand-emerald hover:text-brand-forest">
                {d.name}
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <section className="mt-12">
        <h2 className="text-2xl font-semibold tracking-tight">Location and contact</h2>
        <p className="mt-4">{settings.address}</p>
        <p className="mt-2">Phone: {settings.phone}</p>
        <p className="mt-4"><DpoLink /></p>
      </section>
    </main>
  );
}
