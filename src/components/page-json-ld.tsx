import { BUSINESS, getCanonicalUrl } from "@/lib/site-settings";

export function PageJsonLd({ title, path }: { title: string; path: string }) {
  const url = getCanonicalUrl(path);
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebPage", name: title, url, isPartOf: { "@type": "WebSite", name: BUSINESS.name, url: BUSINESS.canonicalBaseUrl } },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: BUSINESS.canonicalBaseUrl },
          { "@type": "ListItem", position: 2, name: title, item: url },
        ],
      },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}
