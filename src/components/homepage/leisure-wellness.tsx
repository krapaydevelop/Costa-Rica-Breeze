import Link from "next/link";

const LINKS = [
  { name: "Restaurant", href: "/restaurant" },
  { name: "Bar & Nightclub", href: "/bar-nightclub" },
  { name: "Sauna & Steam", href: "/sauna-steam" },
  { name: "Salon & Barbershop", href: "/salon-barbershop" },
  { name: "Car Wash", href: "/car-wash" },
  { name: "Events", href: "/events" },
];

export function LeisureWellness() {
  return (
    <section className="bg-surface-ivory">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="text-3xl font-semibold tracking-tight">Leisure &amp; Wellness</h2>
        <ul className="mt-6 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {LINKS.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="inline-flex items-center gap-2 text-surface-charcoal hover:text-brand-emerald"
              >
                <span>{l.name}</span>
                <span className="text-accent-gold">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
