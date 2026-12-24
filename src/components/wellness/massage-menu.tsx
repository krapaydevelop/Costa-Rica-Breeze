import Image from "next/image";
import { WhatsAppLink } from "@/components/analytics/tracked-links";
import { MASSAGE_TREATMENTS } from "@/lib/massage-treatments";
import { getWhatsAppUri } from "@/lib/site-settings";

export function MassageMenu() {
  return (
    <section aria-labelledby="massage-menu-heading" className="bg-brand-forest px-5 py-12 text-surface-ivory sm:px-8 md:py-16">
      <div className="mx-auto max-w-7xl">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#ffe083]">Wellness menu · prices in UGX</p>
        <h2 id="massage-menu-heading" className="mt-3 text-3xl font-semibold">Massage treatments</h2>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-surface-ivory/85">Contact the team to confirm current availability and session details.</p>
        <ul className="mt-8 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {MASSAGE_TREATMENTS.map((treatment) => (
            <li key={treatment.name} className="flex min-w-0 gap-4 border border-white/15 bg-white p-3 text-brand-emerald sm:p-4">
              <div className="relative h-28 w-24 shrink-0 overflow-hidden bg-surface-ivory sm:h-32 sm:w-28">
                <Image
                  src={treatment.image}
                  alt={treatment.imageAlt}
                  fill
                  sizes="(max-width: 640px) 96px, 112px"
                  className="object-contain"
                />
              </div>
              <div className="flex min-w-0 flex-1 flex-col">
                <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1">
                  <h3 className="text-base font-semibold leading-snug">{treatment.name}</h3>
                  <p className="shrink-0 text-sm font-bold text-brand-forest">UGX {treatment.price}</p>
                </div>
                <p className="mt-2 text-sm leading-5 text-surface-charcoal/75">{treatment.description}</p>
                <WhatsAppLink
                  href={getWhatsAppUri(`Hello Costa Rica Breeze, I would like to enquire about ${treatment.name}. Please share current availability.`)}
                  location="service"
                  service="sauna_steam"
                  className="mt-auto inline-flex min-h-10 w-fit items-end pt-3 text-sm font-semibold text-brand-emerald underline decoration-accent-gold decoration-2 underline-offset-4"
                >
                  Enquire about this treatment
                </WhatsAppLink>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-xs text-surface-ivory">All prices are in Uganda shillings (UGX).</p>
      </div>
    </section>
  );
}
