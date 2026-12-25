import { z } from "zod";

export const updateCategorySchema = z.enum(["announcement", "promotion", "event", "menu_update", "service_update", "general"]);
export const updateStatusSchema = z.enum(["draft", "published", "archived"]);
const slugSchema = z.string().trim().min(3).max(120).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers and hyphens.");
const coverImageSchema = z.string().trim().max(2048).refine((value) => value === "" || (/^\/(?!\/)/.test(value) || /^https:\/\//i.test(value)), "Use a local /images path or an HTTPS image URL.").optional();

export const updateSchema = z.object({
  slug: slugSchema.optional(),
  title: z.string().trim().min(3).max(160),
  excerpt: z.string().trim().max(300).optional().nullable(),
  body: z.string().trim().min(10).max(20000),
  cover_image: coverImageSchema,
  category: updateCategorySchema.default("announcement"),
  status: updateStatusSchema.default("draft"),
  pinned: z.boolean().default(false),
  published_at: z.string().datetime({ offset: true }).optional().nullable(),
  expires_at: z.string().datetime({ offset: true }).optional().nullable(),
});

export const updatePatchSchema = updateSchema.partial();
export type UpdateInput = z.infer<typeof updateSchema>;

export function slugify(title: string, fallback = "update"): string {
  const slug = title.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
    .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").replace(/-{2,}/g, "-").slice(0, 120).replace(/-+$/g, "");
  return slug.length >= 3 ? slug : fallback;
}

export function updateDescription(update: { excerpt?: string | null; body: string }, maxLength = 160): string {
  const source = update.excerpt?.trim() || update.body;
  return source.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim().slice(0, maxLength);
}
