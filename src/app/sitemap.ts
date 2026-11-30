import type { MetadataRoute } from "next";

const BASE = "https://costa-rica-breeze.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "", "/privacy", "/restaurant", "/events", "/bar-nightclub",
    "/car-wash", "/salon-barbershop", "/sauna-steam",
  ];
  const now = new Date();
  return staticRoutes.map((route) => ({
    url: `${BASE}${route}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1.0 : 0.7,
  }));
}
