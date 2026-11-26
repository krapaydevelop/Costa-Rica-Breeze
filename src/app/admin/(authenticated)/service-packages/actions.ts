"use server";
import { z } from "zod";
import { requireRole } from "@/lib/auth/session";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import { revalidatePath } from "next/cache";

const schema = z.object({
  department_id: z.string().uuid(),
  name: z.string().min(1),
  description: z.string().optional().nullable(),
  price: z.coerce.number().min(0),
  currency: z.string().default("UGX"),
  duration_minutes: z.coerce.number().int().optional().nullable(),
  image_url: z.string().optional().nullable(),
  available: z.union([z.literal("on"), z.literal("true"), z.literal(""), z.undefined()]).transform((v) => v === "on" || v === "true"),
  published: z.union([z.literal("on"), z.literal("true"), z.literal(""), z.undefined()]).transform((v) => v === "on" || v === "true"),
});

export async function createServicePackage(formData: FormData) {
  const { user } = await requireRole(["super_admin", "manager"]);
  const parsed = schema.parse(Object.fromEntries(formData));
  const supabase = createServerSupabaseClient();
  const { data, error } = await supabase.from("service_packages").insert(parsed).select("id").single();
  if (error) throw new Error(error.message);
  const admin = createAdminSupabaseClient();
// eslint-disable-next-line @typescript-eslint/no-explicit-any
  await (admin.from("audit_logs") as any).insert({ user_id: user.id, action: "create", entity_type: "service_packages", entity_id: data.id, new_values: parsed });
  revalidatePath("/admin/service-packages");
}

export async function updateServicePackage(id: string, formData: FormData) {
  const { user } = await requireRole(["super_admin", "manager"]);
  const parsed = schema.parse(Object.fromEntries(formData));
  const supabase = createServerSupabaseClient();
  const { data: old } = await supabase.from("service_packages").select("*").eq("id", id).single();
  const { error } = await supabase.from("service_packages").update(parsed).eq("id", id);
  if (error) throw new Error(error.message);
  const admin = createAdminSupabaseClient();
// eslint-disable-next-line @typescript-eslint/no-explicit-any
  await (admin.from("audit_logs") as any).insert({ user_id: user.id, action: "update", entity_type: "service_packages", entity_id: id, old_values: old, new_values: parsed });
  revalidatePath("/admin/service-packages");
}

export async function toggleServicePackagePublished(id: string, published: boolean) {
  const { user } = await requireRole(["super_admin", "manager"]);
  const supabase = createServerSupabaseClient();
  const { error } = await supabase.from("service_packages").update({ published }).eq("id", id);
  if (error) throw new Error(error.message);
  const admin = createAdminSupabaseClient();
// eslint-disable-next-line @typescript-eslint/no-explicit-any
  await (admin.from("audit_logs") as any).insert({ user_id: user.id, action: "toggle_published", entity_type: "service_packages", entity_id: id, new_values: { published } });
  revalidatePath("/admin/service-packages");
}
