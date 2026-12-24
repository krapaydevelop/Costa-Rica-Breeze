import type { Metadata } from "next";
import { getCanonicalUrl } from "@/lib/site-settings";

export interface MetadataInput {
  title: string;
  description: string;
  canonical: string;
  image?: string;
  siteName?: string;
}

export function buildMetadata(input: MetadataInput): Metadata {
  const meta: Metadata = {
    title: input.title,
    description: input.description,
    alternates: { canonical: input.canonical },
  };
  if (input.image) {
    meta.openGraph = {
      title: input.title,
      description: input.description,
      url: input.canonical,
      images: [{ url: input.image }],
      siteName: input.siteName,
    };
  }
  return meta;
}

export function getPublicPageMetadata(input: {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
}): Metadata {
  const image = getCanonicalUrl(input.image ?? "/images/brand/costa-rica-breeze-logo.jpg");
  const metadata = buildMetadata({
    title: input.title,
    description: input.description,
    canonical: getCanonicalUrl(input.path),
    image,
    siteName: "Costa Rica Breeze",
  });
  if (metadata.openGraph) {
    metadata.openGraph.images = [{ url: image, alt: input.imageAlt ?? "Costa Rica Breeze Leisure Hub" }];
  }
  metadata.twitter = {
    card: "summary_large_image",
    title: input.title,
    description: input.description,
    images: [image],
  };
  return metadata;
}
