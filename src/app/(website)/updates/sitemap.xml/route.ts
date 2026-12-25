import { getCanonicalUrl } from "@/lib/site-settings";
import { getPublishedUpdates } from "@/lib/updates/queries";

export const dynamic = "force-dynamic";

function xmlEscape(value: string) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&apos;");
}

export async function GET() {
  const updates = await getPublishedUpdates({ limit: 100 });
  const entries = updates.map((update) => `<url><loc>${xmlEscape(getCanonicalUrl(`/updates/${update.slug}`))}</loc><lastmod>${new Date(update.updated_at).toISOString()}</lastmod></url>`).join("");
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${entries}</urlset>`, {
    headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600" },
  });
}
