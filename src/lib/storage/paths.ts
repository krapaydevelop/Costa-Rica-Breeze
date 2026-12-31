export const PUBLIC_MEDIA_BUCKET = "public-media";

export const IMAGE_KINDS = ["gallery", "event-poster", "service", "service-package", "promotion"] as const;
export type ImageKind = (typeof IMAGE_KINDS)[number];

export function isImageKind(value: unknown): value is ImageKind {
  return typeof value === "string" && (IMAGE_KINDS as readonly string[]).includes(value);
}

export function buildPath(kind: ImageKind, ext: string): string {
  const now = new Date();
  const yyyy = now.getUTCFullYear();
  const mm = String(now.getUTCMonth() + 1).padStart(2, "0");
  return `${kind}/${yyyy}-${mm}/${crypto.randomUUID()}.${ext}`;
}

const MANAGED_PATH =
  /^(gallery|event-poster|service|service-package|promotion)\/\d{4}-\d{2}\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.(webp|jpeg|jpg|png)$/;

export function isManagedPath(path: string): boolean {
  return MANAGED_PATH.test(path);
}

export function publicUrlPrefix(supabaseUrl: string): string {
  return `${supabaseUrl.replace(/\/+$/, "")}/storage/v1/object/public/${PUBLIC_MEDIA_BUCKET}/`;
}

export function publicUrlFor(path: string, supabaseUrl: string): string {
  return `${publicUrlPrefix(supabaseUrl)}${path}`;
}

/** Returns the object path only for URLs that point at files this app uploaded. */
export function pathFromPublicUrl(url: string, supabaseUrl: string): string | null {
  const prefix = publicUrlPrefix(supabaseUrl);
  if (!url.startsWith(prefix)) return null;
  const path = url.slice(prefix.length).split(/[?#]/)[0];
  return isManagedPath(path) ? path : null;
}
