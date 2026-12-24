// Server-only. Do not import from a client component.
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/env";

export type Service = {
  id: string;
  department_id: string;
  category_id: string | null;
  name: string;
  slug: string;
  description: string | null;
  image_url: string | null;
  price: number;
  currency: string;
  duration_minutes: number | null;
  availability: boolean;
  display_order: number;
  published: boolean;
};

export type ServicePackage = {
  id: string;
  department_id: string;
  name: string;
  description: string | null;
  image_url: string | null;
  price: number;
  currency: string;
  duration_minutes: number | null;
  available: boolean;
  published: boolean;
};

export async function getServices(departmentSlug: string): Promise<Service[]> {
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
      .from("services")
      .select("*")
      .eq("department_id", dept.id)
      .eq("published", true)
      .order("display_order", { ascending: true });
    if (error) {
      console.error("getServices", error);
      return [];
    }
    return (data ?? []) as Service[];
  } catch (e) {
    console.error("getServices", e);
    return [];
  }
}

export async function getServicePackages(departmentSlug: string): Promise<ServicePackage[]> {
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
      .from("service_packages")
      .select("*")
      .eq("department_id", dept.id)
      .eq("published", true)
      .eq("available", true)
      .order("created_at", { ascending: true });
    if (error) {
      console.error("getServicePackages", error);
      return [];
    }
    return (data ?? []) as ServicePackage[];
  } catch (e) {
    console.error("getServicePackages", e);
    return [];
  }
}
