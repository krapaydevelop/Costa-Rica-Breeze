import type { Metadata } from "next";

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
