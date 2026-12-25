import { createAdminSupabaseClient } from "@/lib/supabase/admin";

export type PublicUpdate = {
  id: string;
  slug: string;
  title: string;
  excerpt: string | null;
  body: string;
  cover_image: string | null;
  category: string;
  pinned: boolean;
  published_at: string | null;
  updated_at: string;
  created_at: string;
  expires_at: string | null;
  status: string;
};

function isPublic(update: PublicUpdate, now = Date.now()) {
  return update.status === "published" && (!update.published_at || Date.parse(update.published_at) <= now) && (!update.expires_at || Date.parse(update.expires_at) > now);
}

export function filterPublicUpdates(rows: PublicUpdate[], now = Date.now()): PublicUpdate[] {
  return rows.filter((row) => isPublic(row, now));
}

export async function getPublishedUpdates(options: { limit?: number; category?: string; includePinnedFirst?: boolean } = {}): Promise<PublicUpdate[]> {
  try {
    const admin = createAdminSupabaseClient();
    const now = new Date().toISOString();
    let query = admin.from("updates").select("id,slug,title,excerpt,body,cover_image,category,pinned,published_at,created_at,updated_at,expires_at,status")
      .eq("status", "published").or(`published_at.is.null,published_at.lte.${now}`).or(`expires_at.is.null,expires_at.gt.${now}`);
    if (options.category) query = query.eq("category", options.category);
    query = options.includePinnedFirst === false
      ? query.order("published_at", { ascending: false, nullsFirst: false })
      : query.order("pinned", { ascending: false }).order("published_at", { ascending: false, nullsFirst: false });
    const { data, error } = await query.limit(Math.min(Math.max(options.limit ?? 20, 1), 100));
    if (error) return [];
    return filterPublicUpdates((data ?? []) as PublicUpdate[]);
  } catch {
    return [];
  }
}

export async function getPublishedUpdateBySlug(slug: string): Promise<PublicUpdate | null> {
  try {
    const admin = createAdminSupabaseClient();
    const { data, error } = await admin.from("updates").select("id,slug,title,excerpt,body,cover_image,category,pinned,published_at,created_at,updated_at,expires_at,status")
      .eq("slug", slug).eq("status", "published").or(`published_at.is.null,published_at.lte.${new Date().toISOString()}`).maybeSingle();
    if (error || !data) return null;
    const update = data as PublicUpdate;
    return isPublic(update) ? update : null;
  } catch {
    return null;
  }
}
