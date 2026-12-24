import Image from "next/image";
import Link from "next/link";
import { getTelLink, getWhatsAppLink, type Department } from "@/lib/whatsapp";
import { tokens } from "@/lib/tokens";
import { OwnerPhotoGallery } from "@/components/owner-photo-gallery";
import { DepartmentJsonLd } from "@/components/department-json-ld";
import { BUSINESS, getWhatsAppUri } from "@/lib/site-settings";

export type DepartmentExperienceConfig = {
  department: Department;
  eyebrow: string;
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
  imageLabel: string;
  imageFit?: "cover" | "contain";
  detailHeading: string;
  detail: string;
  pendingLabel: string;
  pendingCopy: string;
  related: { label: string; href: string }[];
};

export function DepartmentExperiencePage({
  experience,
  colors,
}: {
  experience: DepartmentExperienceConfig;
  colors: typeof tokens.colors;
}) {
  return (
    <main className="overflow-hidden">
      <DepartmentJsonLd experience={experience} />
      <section
        className="text-surface-ivory"
        style={{ backgroundColor: colors.forest, color: colors.ivory }}
      >
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-8 md:grid-cols-2 md:items-center md:gap-12 md:py-20">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent-gold">
              {experience.eyebrow}
            </p>
            <h1 className="mt-4 max-w-xl text-4xl font-semibold leading-tight sm:text-5xl">
              {experience.title}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-surface-ivory/85 sm:text-lg">
              {experience.description}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={getWhatsAppLink(experience.department)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center bg-accent-gold px-5 py-3 text-sm font-semibold text-brand-emerald hover:bg-accent-amber"
              >
                WhatsApp about {experience.department}
              </a>
              <a
                href={getTelLink()}
                className="inline-flex min-h-12 items-center justify-center border px-5 py-3 text-sm font-semibold hover:bg-white/10"
                style={{ borderColor: colors.ivory, color: colors.ivory }}
              >
                Call {BUSINESS.phoneDisplay}
              </a>
            </div>
            <p className="mt-4 text-sm text-surface-ivory/80">{BUSINESS.hoursDisplay} · {BUSINESS.addressShort}</p>
          </div>

          <figure className="relative min-h-[280px] overflow-hidden border border-white/20 bg-brand-forest md:min-h-[420px]">
            {experience.image ? (
              <Image
                src={experience.image}
                alt={experience.imageAlt ?? `[placeholder] ${experience.department} venue photograph`}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                className={experience.imageFit === "contain" ? "object-contain p-2" : "object-cover"}
              />
            ) : (
              <div
                role="img"
                aria-label={`${experience.department} branded artwork placeholder; venue photography pending`}
                className="flex min-h-[280px] flex-col justify-between p-6 md:min-h-[420px] md:p-8"
                style={{ backgroundColor: colors.charcoal, color: colors.ivory }}
              >
                <span className="text-sm font-semibold uppercase tracking-[0.2em]">
                  Costa Rica Breeze
                </span>
                <span className="text-5xl font-semibold uppercase sm:text-6xl">
                  {experience.department}
                </span>
              </div>
            )}
            {experience.image && experience.imageFit !== "contain" && (
              <div
                className="absolute inset-0"
                style={{ backgroundColor: `${colors.forest}33` }}
              />
            )}
            <figcaption className="absolute inset-x-0 bottom-0 flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-xs font-semibold uppercase tracking-wider text-white sm:px-6">
              <span>{experience.imageLabel}</span>
              {experience.imageAlt?.startsWith("[placeholder]") && (
                <span className="bg-brand-emerald px-3 py-2">Venue photo pending</span>
              )}
            </figcaption>
          </figure>
        </div>
      </section>

      {experience.department === "Sauna & Steam" && <section aria-labelledby="massage-menu-heading" className="bg-brand-forest px-5 py-12 text-surface-ivory sm:px-8 md:py-16">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-surface-ivory">Wellness menu · prices in UGX</p>
          <h2 id="massage-menu-heading" className="mt-3 text-3xl font-semibold">Massage treatments</h2>
          <p className="mt-3 max-w-2xl text-sm text-surface-ivory/90">Ask us about current availability and session details when booking.</p>
          <ul className="mt-8 grid gap-x-10 gap-y-0 md:grid-cols-2">
            {[
              ["Steam scrub / wet scrub", "50,000", "Exfoliating wet scrub with steam for smooth, refreshed skin."],
              ["Swedish massage", "50,000", "Long, flowing strokes to ease tension and promote relaxation."],
              ["Back massage", "50,000", "Focused on the back, neck and shoulders to relieve tightness."],
              ["Body scrub massage", "60,000", "Full-body exfoliation followed by a relaxing massage."],
              ["Aromatherapy massage", "70,000", "A calming massage with aromatic oils to relax mind and body."],
              ["Hot towel massage", "80,000", "Warm towels combined with massage to loosen tight muscles."],
              ["Deep tissue massage", "80,000", "Firm pressure that targets knots and long-held muscle tension."],
              ["Calabash massage", "100,000", "A traditional technique using smooth calabash gourds."],
              ["Four hands massage", "200,000", "Two therapists working in sync for an immersive session."],
            ].map(([name, price, description]) => <li key={name} className="border-b border-white/20 py-5">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1"><h3 className="text-lg font-semibold">{name}</h3><p className="font-bold text-surface-ivory">UGX {price}</p></div>
              <p className="mt-2 text-sm leading-6 text-surface-ivory/90">{description}</p>
            </li>)}
          </ul>
          <a href={getWhatsAppUri("Hello Costa Rica Breeze, I would like to enquire about booking a massage. Please share current availability.")} target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex min-h-12 items-center justify-center bg-accent-gold px-5 py-3 text-sm font-bold text-brand-emerald hover:bg-accent-amber">Ask about massage on WhatsApp</a>
        </div>
      </section>}

      <section className="mx-auto grid max-w-7xl gap-8 px-5 py-12 sm:px-8 md:grid-cols-[1.1fr_0.9fr] md:gap-16 md:py-16">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-forest">
            Costa Rica Breeze / Makerere Kavule
          </p>
          <h2 className="mt-3 text-2xl font-semibold text-brand-emerald sm:text-3xl">
            {experience.detailHeading}
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-surface-charcoal/80">
            {experience.detail}
          </p>
        </div>
        <aside
          className="border-l-4 bg-white p-5 sm:p-6"
          style={{ borderColor: colors.gold }}
          aria-labelledby="owner-pending-heading"
        >
          <p id="owner-pending-heading" className="text-xs font-bold uppercase tracking-[0.16em] text-brand-emerald">Need details?</p>
          <p className="mt-3 text-sm leading-6 text-surface-charcoal/80">Contact the team for current prices, availability and arrangements for {experience.department.toLowerCase()}. The venue is open 24 hours every day.</p>
          <Link href="/contact" className="mt-4 inline-flex min-h-11 items-center rounded border border-brand-emerald px-4 py-2 text-sm font-semibold text-brand-emerald underline decoration-accent-gold decoration-2 underline-offset-4 hover:bg-brand-emerald hover:text-white">
            Contact the team
          </Link>
        </aside>
      </section>

      {experience.department === "Restaurant" && <OwnerPhotoGallery group="restaurant" excludeSrc={experience.image} />}
      {experience.department === "Bar & Nightclub" && <OwnerPhotoGallery group="bar" excludeSrc={experience.image} />}
      {experience.department === "Sauna & Steam" && <OwnerPhotoGallery group="sauna" excludeSrc={experience.image} />}
      {experience.department === "Salon & Barbershop" && <OwnerPhotoGallery group="salon" excludeSrc={experience.image} />}
      {experience.department === "Car Wash" && <OwnerPhotoGallery group="carWash" excludeSrc={experience.image} />}
      {experience.department === "Events" && <OwnerPhotoGallery group="events" excludeSrc={experience.image} />}

      <section className="border-t border-surface-charcoal/10 bg-white">
        <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 md:py-12">
          <h2 className="text-xl font-semibold text-brand-emerald sm:text-2xl">
            Explore more at Costa Rica Breeze
          </h2>
          <nav aria-label="Related experiences" className="mt-5 flex flex-wrap gap-x-6 gap-y-3">
            {experience.related.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="font-medium text-brand-emerald underline decoration-accent-gold decoration-2 underline-offset-4 hover:text-brand-forest"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </section>
    </main>
  );
}
