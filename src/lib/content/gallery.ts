// Server-only. Do not import from a client component.
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/env";

export type GalleryImage = {
  id: string;
  department_id: string | null;
  department?: { slug: string; name: string } | null;
  title: string | null;
  description: string | null;
  image_url: string;
  alt_text: string;
  display_order: number;
  published: boolean;
};

export async function getGalleryImages(options?: {
  departmentSlug?: string;
}): Promise<GalleryImage[]> {
  if (!isSupabaseConfigured()) return [];
  try {
    const supabase = await createServerSupabaseClient();
    let q = supabase
      .from("gallery_images")
      .select("*, department:departments(slug, name)")
      .eq("published", true)
      .order("display_order", { ascending: true });
    if (options?.departmentSlug) {
      const { data: dept } = await supabase
        .from("departments")
        .select("id")
        .eq("slug", options.departmentSlug)
        .maybeSingle();
      if (dept) q = q.eq("department_id", dept.id);
    }
    const { data, error } = await q;
    if (error) {
      console.error("getGalleryImages", error);
      return [];
    }
    return (data ?? []) as GalleryImage[];
  } catch (e) {
    console.error("getGalleryImages", e);
    return [];
  }
}
