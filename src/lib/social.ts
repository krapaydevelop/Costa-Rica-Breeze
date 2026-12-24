import { BUSINESS } from "@/lib/site-settings";

export type SocialPlatform = "facebook" | "instagram" | "tiktok" | "x" | "youtube";

export type SocialLinks = {
  facebook: string | null;
  instagram: string | null;
  tiktok: string | null;
  x: string | null;
  youtube: string | null;
};

export const socialLinks: SocialLinks = {
  facebook: null,
  instagram: BUSINESS.social.instagram,
  tiktok: BUSINESS.social.tiktok,
  x: null,
  youtube: null,
};

export function activeSocialLinks(): { platform: SocialPlatform; url: string }[] {
  const out: { platform: SocialPlatform; url: string }[] = [];
  (Object.keys(socialLinks) as SocialPlatform[]).forEach((p) => {
    const url = socialLinks[p];
    if (url) out.push({ platform: p, url });
  });
  return out;
}

export function socialSameAs(): string[] {
  return activeSocialLinks().map((s) => s.url);
}
