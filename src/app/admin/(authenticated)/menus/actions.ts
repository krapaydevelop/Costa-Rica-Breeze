"use server";
import { z } from "zod";
import { requireRole, requireProfileDepartment } from "@/lib/auth/session";
import { assertDepartmentOwnership } from "@/lib/auth/department-guard";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import { revalidatePath } from "next/cache";

const schema = z.object({
  department_id: z.string().uuid(),
  category_id: z.string().uuid().optional().nullable(),
  name: z.string().min(1),
  slug: z.string().min(1),
  description: z.string().optional().nullable(),
  price: z.coerce.number().min(0),
  currency: z.string().default("UGX"),
  availability: z.coerce.boolean().default(true),
  featured: z.coerce.boolean().default(false),
  display_order: z.coerce.number().int().default(0),
  published: z.preprocess((v) => v === "on" || v === true, z.boolean()).default(false),
});

export async function createMenuItem(formData: FormData) {
  const { user } = await requireRole(["super_admin", "manager", "department_staff"]);
  const profile = await requireProfileDepartment();
  const parsed = schema.parse(Object.fromEntries(formData));
  assertDepartmentOwnership(profile.role, profile.department_id, parsed.department_id);
  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase.from("menu_items").insert(parsed).select("id").single();
  if (error) throw new Error(error.message);
  // audit log
  const admin = createAdminSupabaseClient();
// eslint-disable-next-line @typescript-eslint/no-explicit-any
  await (admin.from("audit_logs") as any).insert({
    user_id: user.id,
    action: "create",
    entity_type: "menu_items",
    entity_id: data.id,
    new_values: parsed,
  });
  revalidatePath("/restaurant");
  revalidatePath("/admin/menus");
}

export async function updateMenuItem(id: string, formData: FormData) {
  const { user } = await requireRole(["super_admin", "manager", "department_staff"]);
  const profile = await requireProfileDepartment();
  const parsed = schema.parse(Object.fromEntries(formData));
  const supabase = await createServerSupabaseClient();
  const { data: old } = await supabase.from("menu_items").select("*").eq("id", id).single();
  assertDepartmentOwnership(profile.role, profile.department_id, old?.department_id ?? parsed.department_id);
  const { error } = await supabase.from("menu_items").update(parsed).eq("id", id);
  if (error) throw new Error(error.message);
  const admin = createAdminSupabaseClient();
// eslint-disable-next-line @typescript-eslint/no-explicit-any
  await (admin.from("audit_logs") as any).insert({
    user_id: user.id,
    action: "update",
    entity_type: "menu_items",
    entity_id: id,
    old_values: old,
    new_values: parsed,
  });
  revalidatePath("/restaurant");
  revalidatePath("/admin/menus");
}

export async function togglePublished(id: string, published: boolean) {
  const { user } = await requireRole(["super_admin", "manager", "department_staff"]);
  const profile = await requireProfileDepartment();
  const supabase = await createServerSupabaseClient();
  const { data: row } = await supabase.from("menu_items").select("department_id").eq("id", id).single();
  assertDepartmentOwnership(profile.role, profile.department_id, row?.department_id);
  const { error } = await supabase.from("menu_items").update({ published }).eq("id", id);
  if (error) throw new Error(error.message);
  const admin = createAdminSupabaseClient();
// eslint-disable-next-line @typescript-eslint/no-explicit-any
  await (admin.from("audit_logs") as any).insert({
    user_id: user.id,
    action: "toggle_published",
    entity_type: "menu_items",
    entity_id: id,
    new_values: { published },
  });
  revalidatePath("/restaurant");
  revalidatePath("/admin/menus");
}



