import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import { getSupabaseUrl } from "@/lib/env";
import { pathFromPublicUrl, PUBLIC_MEDIA_BUCKET } from "./paths";

const IMAGE_COLUMNS = [
  ["gallery_images", "image_url"],
  ["events", "poster_url"],
  ["services", "image_url"],
  ["service_packages", "image_url"],
  ["promotions", "image_url"],
] as const;

/**
 * Deletes an uploaded image when no content row references it any more.
 * Typed external URLs are ignored, and any lookup error keeps the file.
 * Never throws: cleanup must not fail the save that triggered it.
 */
export async function removeImageIfUnreferenced(url: unknown): Promise<void> {
  if (typeof url !== "string" || !url) return;
  try {
    const path = pathFromPublicUrl(url, getSupabaseUrl());
    if (!path) return;

    const admin = createAdminSupabaseClient();
    for (const [table, column] of IMAGE_COLUMNS) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const { count, error } = await (admin.from(table) as any)
        .select("id", { count: "exact", head: true })
        .like(column, `%/${PUBLIC_MEDIA_BUCKET}/${path}%`);
      if (error) {
        console.error(`[storage-cleanup] reference check failed on ${table}:`, error.message);
        return;
      }
      if ((count ?? 0) > 0) return;
    }

    const { error } = await admin.storage.from(PUBLIC_MEDIA_BUCKET).remove([path]);
    if (error) console.error("[storage-cleanup] remove failed:", error.message);
  } catch (err) {
    console.error("[storage-cleanup] unexpected error:", err instanceof Error ? err.message : err);
  }
}
