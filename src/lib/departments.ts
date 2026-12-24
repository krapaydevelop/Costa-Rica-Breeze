import { createServerSupabaseClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/env";

export async function getDepartmentBySlug(slug: string) {
  if (!isSupabaseConfigured()) return null;
  const supabase = await createServerSupabaseClient();
  const { data } = await supabase
    .from("departments")
    .select("name, slug, description")
    .eq("slug", slug)
    .maybeSingle();
  return data;
}
