export type ImageKind = "gallery" | "event-poster" | "menu-item" | "service" | "private";

export function bucketFor(kind: ImageKind): "public-media" | "private-media" {
  if (kind === "private") return "private-media";
  return "public-media";
}

export function buildPath(kind: ImageKind, ext: string): string {
  const bucket = bucketFor(kind);
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const uuid = crypto.randomUUID();
  return `${bucket}/${kind}/${yyyy}-${mm}/${uuid}.${ext}`;
}
