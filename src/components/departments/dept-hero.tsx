import { getTelLink, getWhatsAppLink } from "@/lib/whatsapp";

type DeptHeroProps = {
  name: string;
  description: string;
  department: Parameters<typeof getWhatsAppLink>[0];
};

export function DeptHero({ name, description, department }: DeptHeroProps) {
  return (
    <section className="bg-brand-emerald text-surface-ivory">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <h1 className="text-4xl font-bold tracking-tight md:text-5xl">{name}</h1>
        <p className="mt-4 max-w-2xl text-lg text-surface-ivory/80">
          {description}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={getTelLink()}
            className="rounded bg-accent-gold px-5 py-2.5 text-sm font-medium text-brand-emerald hover:bg-accent-amber"
          >
            Call +256 774 313 967
          </a>
          <a
            href={getWhatsAppLink(department)}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded border border-surface-ivory px-5 py-2.5 text-sm font-medium hover:bg-surface-ivory hover:text-brand-emerald"
          >
            WhatsApp Us
          </a>
        </div>
        <p className="mt-6 text-sm text-surface-ivory/60">
          Makerere Kavule, Bombo Road, next to Tosha Petrol Station, Kampala, Uganda
        </p>
      </div>
    </section>
  );
}
