import { OwnerGallery } from "@/components/gallery/owner-gallery";
import type { Metadata } from "next";
import { getPublicPageMetadata } from "@/lib/seo/metadata";
import { PageJsonLd } from "@/components/page-json-ld";

export const dynamic = "force-dynamic";
const galleryTitle = "Photo Gallery | Costa Rica Breeze Leisure Hub, Kampala";
export const metadata: Metadata = getPublicPageMetadata({
  title: galleryTitle,
  description: "Photographs of the restaurant, bar, wellness, salon, car wash and event facilities at Costa Rica Breeze in Makerere Kavule, Kampala.",
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-16">
      <PageJsonLd title={galleryTitle} path="/gallery" />
      <h1 className="text-4xl font-bold tracking-tight">Gallery</h1>
      <OwnerGallery />
    </main>
  );
}
