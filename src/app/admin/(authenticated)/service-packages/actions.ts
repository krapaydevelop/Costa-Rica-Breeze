"use server";
import { requireRole, requireProfileDepartment } from "@/lib/auth/session";
import { assertDepartmentOwnership } from "@/lib/auth/department-guard";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import { revalidatePath } from "next/cache";
import { removeImageIfUnreferenced } from "@/lib/storage/cleanup";

import { schema } from "./schema";

export async function createServicePackage(formData: FormData) {
  const { user } = await requireRole(["super_admin", "manager", "department_staff"]);
  const profile = await requireProfileDepartment();
  const parsed = schema.parse(Object.fromEntries(formData));
  assertDepartmentOwnership(profile.role, profile.department_id, parsed.department_id);
  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase.from("service_packages").insert(parsed).select("id").single();
  if (error) throw new Error(error.message);
  const admin = createAdminSupabaseClient();
// eslint-disable-next-line @typescript-eslint/no-explicit-any
  await (admin.from("audit_logs") as any).insert({ user_id: user.id, action: "create", entity_type: "service_packages", entity_id: data.id, new_values: parsed });
  revalidatePath("/admin/service-packages");
}

export async function updateServicePackage(id: string, formData: FormData) {
  const { user } = await requireRole(["super_admin", "manager", "department_staff"]);
  const profile = await requireProfileDepartment();
  const parsed = schema.parse(Object.fromEntries(formData));
  const supabase = await createServerSupabaseClient();
  const { data: old } = await supabase.from("service_packages").select("*").eq("id", id).single();
  assertDepartmentOwnership(profile.role, profile.department_id, old?.department_id ?? parsed.department_id);
  const { error } = await supabase.from("service_packages").update(parsed).eq("id", id);
  if (error) throw new Error(error.message);
  if (old?.image_url !== parsed.image_url) await removeImageIfUnreferenced(old?.image_url);
  const admin = createAdminSupabaseClient();
// eslint-disable-next-line @typescript-eslint/no-explicit-any
  await (admin.from("audit_logs") as any).insert({ user_id: user.id, action: "update", entity_type: "service_packages", entity_id: id, old_values: old, new_values: parsed });
  revalidatePath("/admin/service-packages");
}

export async function toggleServicePackagePublished(id: string, published: boolean) {
  const { user } = await requireRole(["super_admin", "manager", "department_staff"]);
  const profile = await requireProfileDepartment();
  const supabase = await createServerSupabaseClient();
  const { data: row } = await supabase.from("service_packages").select("department_id").eq("id", id).single();
  assertDepartmentOwnership(profile.role, profile.department_id, row?.department_id);
  const { error } = await supabase.from("service_packages").update({ published }).eq("id", id);
  if (error) throw new Error(error.message);
  const admin = createAdminSupabaseClient();
// eslint-disable-next-line @typescript-eslint/no-explicit-any
  await (admin.from("audit_logs") as any).insert({ user_id: user.id, action: "toggle_published", entity_type: "service_packages", entity_id: id, new_values: { published } });
  revalidatePath("/admin/service-packages");
}


