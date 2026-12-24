// Server-only. Do not import from a client component.
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/env";

export type Promotion = {
  id: string;
  department_id: string | null;
  title: string;
  description: string | null;
  image_url: string | null;
  start_date: string;
  end_date: string | null;
  status: string;
  published: boolean;
};

export async function getActivePromotions(options?: {
  departmentSlug?: string;
}): Promise<Promotion[]> {
  if (!isSupabaseConfigured()) return [];
  try {
    const supabase = await createServerSupabaseClient();
    const today = new Date().toISOString().slice(0, 10);
    let q = supabase
      .from("promotions")
      .select("*")
      .eq("published", true)
      .lte("start_date", today)
      .or(`end_date.is.null,end_date.gte.${today}`)
      .order("start_date", { ascending: false });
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
      console.error("getActivePromotions", error);
      return [];
    }
    return (data ?? []) as Promotion[];
  } catch (e) {
    console.error("getActivePromotions", e);
    return [];
  }
}
