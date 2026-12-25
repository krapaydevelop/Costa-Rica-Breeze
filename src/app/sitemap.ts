import type { MetadataRoute } from "next";
import { getCanonicalUrl } from "@/lib/site-settings";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: {
    path: string;
    changeFrequency: NonNullable<MetadataRoute.Sitemap[number]["changeFrequency"]>;
    priority: number;
  }[] = [
    { path: "", changeFrequency: "monthly", priority: 1.0 },
    { path: "/privacy", changeFrequency: "monthly", priority: 0.7 },
    { path: "/terms", changeFrequency: "yearly", priority: 0.3 },
    { path: "/about", changeFrequency: "monthly", priority: 0.6 },
    { path: "/restaurant", changeFrequency: "monthly", priority: 0.7 },
    { path: "/events", changeFrequency: "monthly", priority: 0.7 },
    { path: "/bar-nightclub", changeFrequency: "monthly", priority: 0.7 },
    { path: "/car-wash", changeFrequency: "monthly", priority: 0.7 },
    { path: "/salon-barbershop", changeFrequency: "monthly", priority: 0.7 },
    { path: "/sauna-steam", changeFrequency: "monthly", priority: 0.7 },
    { path: "/gallery", changeFrequency: "monthly", priority: 0.6 },
    { path: "/contact", changeFrequency: "monthly", priority: 0.6 },
    { path: "/updates", changeFrequency: "weekly", priority: 0.7 },
  ];
  const now = new Date();
  return staticRoutes.map(({ path, changeFrequency, priority }) => ({
    url: getCanonicalUrl(path),
    lastModified: now,
    changeFrequency,
    priority,
  }));
}
