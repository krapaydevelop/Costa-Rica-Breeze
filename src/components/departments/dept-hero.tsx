import Image from "next/image";
import { getTelLink, getWhatsAppLink } from "@/lib/whatsapp";
import { PLACEHOLDER_IMAGES } from "@/lib/images";
import { BUSINESS } from "@/lib/site-settings";
import { CallLink, WhatsAppLink } from "@/components/analytics/tracked-links";

type DeptHeroProps = {
  name: string;
  description: string;
  department: Parameters<typeof getWhatsAppLink>[0];
};

const DEPT_IMAGE: Record<string, string> = {
  Restaurant: PLACEHOLDER_IMAGES.restaurant,
  "Bar & Nightclub": PLACEHOLDER_IMAGES.barNightclub,
  "Sauna & Steam": PLACEHOLDER_IMAGES.saunaSteam,
  "Salon & Barbershop": PLACEHOLDER_IMAGES.salonBarbershop,
  "Car Wash": PLACEHOLDER_IMAGES.carWash,
};

export function DeptHero({ name, description, department }: DeptHeroProps) {
  return (
    <section className="bg-brand-emerald text-surface-ivory">
      <Image
        src={DEPT_IMAGE[department as string] ?? PLACEHOLDER_IMAGES.hero}
        alt={`[placeholder] ${name}`}
        width={1600}
        height={600}
        className="w-full h-auto object-cover mb-6 rounded-md border border-surface-ivory/20"
      />
      <div className="mx-auto max-w-6xl px-6 py-16">
        <h1 className="text-4xl font-bold tracking-tight md:text-5xl">{name}</h1>
        <p className="mt-4 max-w-2xl text-lg text-surface-ivory/80">
          {description}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <CallLink
            href={getTelLink()}
            location="service"
            className="rounded bg-accent-gold px-5 py-2.5 text-sm font-medium text-brand-emerald hover:bg-accent-amber"
          >
            Call {BUSINESS.phoneDisplay}
          </CallLink>
          <WhatsAppLink
            href={getWhatsAppLink(department)}
            location="service"
            className="rounded border border-surface-ivory px-5 py-2.5 text-sm font-medium hover:bg-surface-ivory hover:text-brand-emerald"
          >
            WhatsApp Us
          </WhatsAppLink>
        </div>
        <p className="mt-6 text-sm text-surface-ivory/60">
          {BUSINESS.addressFull} · {BUSINESS.hoursDisplay}
        </p>
      </div>
    </section>
  );
}
