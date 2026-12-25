import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getPublishedUpdateBySlug, getPublishedUpdates } from "@/lib/updates/queries";
import { updateDescription } from "@/lib/updates/schema";
import { BUSINESS, getCanonicalUrl, getWhatsAppUri } from "@/lib/site-settings";

export const dynamic = "force-dynamic";
type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const update = await getPublishedUpdateBySlug(slug);
  if (!update) return { title: "Update not found | Costa Rica Breeze Leisure Hub", robots: { index: false, follow: false } };
  const description = updateDescription(update);
  const canonical = getCanonicalUrl(`/updates/${update.slug}`);
  return {
    title: `${update.title} | Costa Rica Breeze Leisure Hub`,
    description,
    alternates: { canonical },
    openGraph: { title: update.title, description, url: canonical, siteName: BUSINESS.name, type: "article", ...(update.cover_image ? { images: [update.cover_image] } : {}) },
    twitter: { card: update.cover_image ? "summary_large_image" : "summary", title: update.title, description, ...(update.cover_image ? { images: [update.cover_image] } : {}) },
  };
}

export default async function UpdateDetailPage({ params }: Props) {
  const { slug } = await params;
  const update = await getPublishedUpdateBySlug(slug);
  if (!update) notFound();
  const related = (await getPublishedUpdates({ limit: 4 })).filter((item) => item.id !== update.id).slice(0, 3);
  const canonical = getCanonicalUrl(`/updates/${update.slug}`);
  const paragraphs = update.body.split(/\n\s*\n/).map((part) => part.trim()).filter(Boolean);
  const image = update.cover_image ? [update.cover_image] : undefined;
  const jsonLd = { "@context": "https://schema.org", "@type": "NewsArticle", headline: update.title, description: updateDescription(update), datePublished: update.published_at ?? update.created_at, dateModified: update.updated_at, author: { "@type": "Organization", name: BUSINESS.name }, publisher: { "@type": "Organization", name: BUSINESS.name, logo: { "@type": "ImageObject", url: getCanonicalUrl("/images/brand/costa-rica-breeze-logo.jpg") } }, mainEntityOfPage: canonical, ...(image ? { image } : {}) };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    <main className="mx-auto max-w-4xl px-5 py-12 sm:px-8 sm:py-18">
      <Link href="/updates" className="text-sm font-semibold text-brand-emerald underline decoration-accent-gold underline-offset-4">← All updates</Link>
      <article className="mt-7">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-forest">{update.category.replaceAll("_", " ")}</p>
        <h1 className="mt-3 text-4xl font-semibold leading-tight tracking-tight text-brand-emerald sm:text-5xl">{update.title}</h1>
        <time className="mt-4 block text-sm text-surface-charcoal/60" dateTime={update.published_at ?? update.updated_at}>{new Date(update.published_at ?? update.updated_at).toLocaleDateString("en-UG", { year: "numeric", month: "long", day: "numeric" })}</time>
        {update.cover_image && <div className="relative mt-8 aspect-[4/3] overflow-hidden bg-brand-forest/5 sm:aspect-[16/9]"><Image src={update.cover_image} alt={`${update.title} cover`} fill unoptimized sizes="(max-width: 768px) 100vw, 896px" className="object-contain" /></div>}
        {update.excerpt && <p className="mt-8 border-l-2 border-accent-gold pl-4 font-serif text-xl italic leading-8 text-brand-forest">{update.excerpt}</p>}
        <div className="mt-7 space-y-5 text-base leading-8 text-surface-charcoal/85">{paragraphs.map((paragraph, index) => <p key={`${index}-${paragraph.slice(0, 20)}`} className="whitespace-pre-wrap">{paragraph}</p>)}</div>
      </article>
      <div className="mt-8 flex flex-wrap gap-3"><a href={getWhatsAppUri(`Hello Costa Rica Breeze, I have a question about: ${update.title}`)} className="inline-flex min-h-11 items-center bg-brand-emerald px-5 py-3 text-sm font-semibold text-white">Ask on WhatsApp</a><a href={BUSINESS.phoneUri} className="inline-flex min-h-11 items-center border border-brand-emerald px-5 py-3 text-sm font-semibold text-brand-emerald">Call {BUSINESS.phoneDisplay}</a></div>
      {related.length > 0 && <section className="mt-14 border-t border-surface-charcoal/10 pt-8"><h2 className="text-2xl font-semibold text-brand-emerald">More updates</h2><ul className="mt-4 grid gap-3 sm:grid-cols-3">{related.map((item) => <li key={item.id} className="border border-surface-charcoal/10 p-4"><Link href={`/updates/${item.slug}`} className="font-semibold text-brand-emerald underline decoration-accent-gold underline-offset-4">{item.title}</Link></li>)}</ul></section>}
    </main>
  </>;
}
