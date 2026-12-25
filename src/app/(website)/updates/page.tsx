import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { getPublishedUpdates } from "@/lib/updates/queries";
import { updateCategorySchema } from "@/lib/updates/schema";
import { BUSINESS, getCanonicalUrl, getWhatsAppUri } from "@/lib/site-settings";
import { PageJsonLd } from "@/components/page-json-ld";
import { MediaGallery } from "@/components/updates/media-gallery";

export const dynamic = "force-dynamic";
const title = "Updates & Announcements | Costa Rica Breeze Leisure Hub";
export const metadata: Metadata = {
  title,
  description: `Updates from Costa Rica Breeze Leisure Hub in Makerere Kavule, Kampala. Restaurant, bar, sauna, salon, car wash and events. Call ${BUSINESS.phoneDisplay} or WhatsApp ${BUSINESS.whatsappDisplay}.`,
  alternates: { canonical: getCanonicalUrl("/updates") },
  openGraph: { title, description: "Updates and announcements from Costa Rica Breeze Leisure Hub in Kampala.", url: getCanonicalUrl("/updates"), siteName: BUSINESS.name, type: "website" },
};

type Props = { searchParams: Promise<{ category?: string }> };
export default async function UpdatesPage({ searchParams }: Props) {
  const params = await searchParams;
  const categories = updateCategorySchema.options;
  const category = categories.includes(params.category as (typeof categories)[number]) ? params.category : undefined;
  const updates = await getPublishedUpdates({ limit: 60, category });
  const itemList = updates.map((update, index) => ({ "@type": "ListItem", position: index + 1, url: getCanonicalUrl(`/updates/${update.slug}`), name: update.title }));
  return (
    <>
      <PageJsonLd title={title} path="/updates" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: BUSINESS.canonicalBaseUrl }, { "@type": "ListItem", position: 2, name: "Updates", item: getCanonicalUrl("/updates") }] }) }} />
      {updates.length > 0 && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "ItemList", itemListElement: itemList }) }} />}
      <main className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-forest">Costa Rica Breeze · Kampala</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-brand-emerald sm:text-5xl">Updates & announcements</h1>
          <p className="mt-4 text-base leading-7 text-surface-charcoal/75">News and notices from Costa Rica Breeze Leisure Hub in Makerere Kavule.</p>
        </div>
        <nav aria-label="Filter updates by category" className="mt-8 flex flex-wrap gap-2">
          <Link href="/updates" className={`rounded-full border px-4 py-2 text-sm ${!category ? "border-brand-emerald bg-brand-emerald text-white" : "border-brand-emerald/30 text-brand-emerald"}`}>All updates</Link>
          {categories.map((item) => <Link key={item} href={`/updates?category=${item}`} className={`rounded-full border px-4 py-2 text-sm capitalize ${category === item ? "border-brand-emerald bg-brand-emerald text-white" : "border-brand-emerald/30 text-brand-emerald"}`}>{item.replaceAll("_", " ")}</Link>)}
        </nav>
        {updates.length === 0 ? (
          <section className="mt-10 border border-brand-forest/15 bg-surface-ivory px-6 py-12 text-center">
            <h2 className="text-2xl font-semibold text-brand-emerald">No updates published yet</h2>
            <p className="mx-auto mt-3 max-w-xl leading-7 text-surface-charcoal/75">For the latest information about services and availability, contact Costa Rica Breeze directly.</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3"><a href={getWhatsAppUri("Hello Costa Rica Breeze, please share your latest updates.")} className="inline-flex min-h-11 items-center bg-brand-emerald px-5 py-3 text-sm font-semibold text-white">WhatsApp {BUSINESS.whatsappDisplay}</a><a href={BUSINESS.phoneUri} className="inline-flex min-h-11 items-center border border-brand-emerald px-5 py-3 text-sm font-semibold text-brand-emerald">Call {BUSINESS.phoneDisplay}</a></div>
          </section>
        ) : <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{updates.map((update) => <article key={update.id} className="overflow-hidden border border-surface-charcoal/10 bg-white shadow-sm">
          {update.cover_image && <div className="relative aspect-[4/3] bg-brand-forest/5"><Image src={update.cover_image} alt={`${update.title} cover`} fill unoptimized sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-contain" /></div>}
          <div className="p-5"><div className="flex items-center justify-between gap-2"><span className="text-xs font-bold uppercase tracking-wider text-brand-forest">{update.category.replaceAll("_", " ")}</span>{update.pinned && <span className="text-xs font-semibold text-accent-amber">Pinned</span>}</div><time className="mt-2 block text-xs text-surface-charcoal/60" dateTime={update.published_at ?? update.updated_at}>{new Date(update.published_at ?? update.updated_at).toLocaleDateString("en-UG", { year: "numeric", month: "long", day: "numeric" })}</time><h2 className="mt-3 text-xl font-semibold leading-snug text-brand-emerald"><Link href={`/updates/${update.slug}`} className="hover:underline">{update.title}</Link></h2><p className="mt-3 line-clamp-4 text-sm leading-6 text-surface-charcoal/75">{update.excerpt || update.body}</p><Link href={`/updates/${update.slug}`} className="mt-4 inline-flex min-h-10 items-center text-sm font-semibold text-brand-emerald underline decoration-accent-gold decoration-2 underline-offset-4">Read update ↗</Link></div>
        </article>)}</div>}
        <MediaGallery />
      </main>
    </>
  );
}
