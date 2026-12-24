import { OwnerGallery } from "@/components/gallery/owner-gallery";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Photo Gallery | Costa Rica Breeze Leisure Hub, Kampala",
  description:
    "Photographs of the restaurant, bar, wellness, salon, car wash and event facilities at Costa Rica Breeze in Makerere Kavule, Kampala.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-16">
      <h1 className="text-4xl font-bold tracking-tight">Gallery</h1>
      <OwnerGallery />
    </main>
  );
}
