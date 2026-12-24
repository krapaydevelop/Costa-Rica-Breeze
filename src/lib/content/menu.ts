// Server-only. Do not import from a client component.
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/env";

export type MenuCategory = {
  id: string;
  department_id: string;
  name: string;
  slug: string;
  description: string | null;
  image: string | null;
  display_order: number;
  active: boolean;
};

export type MenuItem = {
  id: string;
  department_id: string;
  category_id: string | null;
  name: string;
  slug: string;
  description: string | null;
  image_url: string | null;
  price: number;
  currency: string;
  availability: boolean;
  featured: boolean;
  dietary_information: string | null;
  allergen_information: string | null;
  display_order: number;
  published: boolean;
};

export async function getMenuCategories(departmentSlug: string): Promise<MenuCategory[]> {
  if (!isSupabaseConfigured()) return [];
  try {
    const supabase = await createServerSupabaseClient();
    const { data: dept } = await supabase
      .from("departments")
      .select("id")
      .eq("slug", departmentSlug)
      .maybeSingle();
    if (!dept) return [];
    const { data, error } = await supabase
      .from("menu_categories")
      .select("*")
      .eq("department_id", dept.id)
      .eq("active", true)
      .order("display_order", { ascending: true });
    if (error) {
      console.error("getMenuCategories", error);
      return [];
    }
    return (data ?? []) as MenuCategory[];
  } catch (e) {
    console.error("getMenuCategories", e);
    return [];
  }
}

export async function getMenuItems(
  departmentSlug: string,
  options?: { featured?: boolean }
): Promise<MenuItem[]> {
  if (!isSupabaseConfigured()) return [];
  try {
    const supabase = await createServerSupabaseClient();
    const { data: dept } = await supabase
      .from("departments")
      .select("id")
      .eq("slug", departmentSlug)
      .maybeSingle();
    if (!dept) return [];
    let q = supabase
      .from("menu_items")
      .select("*")
      .eq("department_id", dept.id)
      .eq("published", true)
      .order("display_order", { ascending: true });
    if (options?.featured) q = q.eq("featured", true);
    const { data, error } = await q;
    if (error) {
      console.error("getMenuItems", error);
      return [];
    }
    return (data ?? []) as MenuItem[];
  } catch (e) {
    console.error("getMenuItems", e);
    return [];
  }
}
