import type { MetadataRoute } from "next";

const BASE = "https://costaricabreeze.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "", "/restaurant", "/bar-nightclub", "/sauna-steam", "/salon-barbershop",
    "/car-wash", "/events", "/gallery", "/about", "/contact", "/privacy", "/terms",
  ];
  return staticRoutes.map((route) => ({
    url: `${BASE}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.8,
  }));
}
