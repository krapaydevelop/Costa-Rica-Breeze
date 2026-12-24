// Server-only. Do not import from a client component.
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/env";

export type Faq = {
  id: string;
  department_id: string | null;
  question: string;
  answer: string;
  display_order: number;
  published: boolean;
};

export async function getFaqs(options?: {
  departmentSlug?: string;
}): Promise<Faq[]> {
  if (!isSupabaseConfigured()) return [];
  try {
    const supabase = await createServerSupabaseClient();
    let q = supabase
      .from("faqs")
      .select("*")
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
      console.error("getFaqs", error);
      return [];
    }
    return (data ?? []) as Faq[];
  } catch (e) {
    console.error("getFaqs", e);
    return [];
  }
}
