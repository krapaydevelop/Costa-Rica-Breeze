import type { MetadataRoute } from "next";
import { BUSINESS, getCanonicalUrl } from "@/lib/site-settings";

export default function robots(): MetadataRoute.Robots {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || BUSINESS.canonicalBaseUrl;
  const vercelEnvironment = process.env.VERCEL_ENV;
  const isStaging =
    siteUrl.includes("netlify.app") ||
    siteUrl.startsWith("http://localhost") ||
    (Boolean(vercelEnvironment) && vercelEnvironment !== "production");
  if (isStaging) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/admin", "/api"] },
      { userAgent: "GPTBot", disallow: "/" },
      { userAgent: "CCBot", disallow: "/" },
      { userAgent: "Google-Extended", disallow: "/" },
    ],
    sitemap: [getCanonicalUrl("/sitemap.xml"), getCanonicalUrl("/updates/sitemap.xml")],
    host: BUSINESS.canonicalBaseUrl,
  };
}
