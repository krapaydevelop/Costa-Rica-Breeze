import Image from "next/image";
import Link from "next/link";
import { PLACEHOLDER_IMAGES } from "@/lib/images";

const EXPERIENCES = [
  { name: "Restaurant & Dining", href: "/restaurant", desc: "Restaurant and Dining", image: PLACEHOLDER_IMAGES.restaurant },
  { name: "Bar & Nightclub", href: "/bar-nightclub", desc: "Bar and Nightclub", image: PLACEHOLDER_IMAGES.barNightclub },
  { name: "Sauna & Steam", href: "/sauna-steam", desc: "Sauna and Steam", image: PLACEHOLDER_IMAGES.saunaSteam },
  { name: "Salon & Barbershop", href: "/salon-barbershop", desc: "Salon and Barbershop", image: PLACEHOLDER_IMAGES.salonBarbershop },
  { name: "Car Wash", href: "/car-wash", desc: "Car Wash", image: PLACEHOLDER_IMAGES.carWash },
  { name: "Events & Celebrations", href: "/events", desc: "Events and Celebrations", image: PLACEHOLDER_IMAGES.hero },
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
              <Image
                src={e.image}
                alt={`[placeholder] ${e.name}`}
                width={400}
                height={250}
                className="w-full h-32 object-cover mb-3 rounded-md border border-surface-ivory/20"
              />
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
