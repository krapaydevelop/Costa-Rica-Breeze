import Link from "next/link";

const EXPERIENCES = [
  { name: "Restaurant & Dining", href: "/restaurant", desc: "Restaurant and Dining" },
  { name: "Bar & Nightclub", href: "/bar-nightclub", desc: "Bar and Nightclub" },
  { name: "Sauna & Steam", href: "/sauna-steam", desc: "Sauna and Steam" },
  { name: "Salon & Barbershop", href: "/salon-barbershop", desc: "Salon and Barbershop" },
  { name: "Car Wash", href: "/car-wash", desc: "Car Wash" },
  { name: "Events & Celebrations", href: "/events", desc: "Events and Celebrations" },
];

export function ExperiencesGrid() {
  return (
    <section id="experiences" className="bg-surface-charcoal text-surface-ivory">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="text-3xl font-semibold tracking-tight">Our Experiences</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {EXPERIENCES.map((e) => (
            <Link
              key={e.href}
              href={e.href}
              className="rounded border border-surface-ivory/10 bg-surface-ivory/5 p-6 transition hover:bg-surface-ivory/10"
            >
              <h3 className="text-lg font-semibold">{e.name}</h3>
              <p className="mt-2 text-sm text-surface-ivory/70">{e.desc}</p>
              <span className="mt-4 inline-block text-sm text-accent-gold">
                Explore →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
