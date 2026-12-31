"use server";
import { requireRole, requireProfileDepartment } from "@/lib/auth/session";
import { assertDepartmentOwnership } from "@/lib/auth/department-guard";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import { revalidatePath } from "next/cache";
import { removeImageIfUnreferenced } from "@/lib/storage/cleanup";

import { schema } from "./schema";

export async function createService(formData: FormData) {
  const { user } = await requireRole(["super_admin", "manager", "department_staff"]);
  const profile = await requireProfileDepartment();
  const parsed = schema.parse(Object.fromEntries(formData));
  assertDepartmentOwnership(profile.role, profile.department_id, parsed.department_id);
  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase.from("services").insert(parsed).select("id").single();
  if (error) throw new Error(error.message);
  const admin = createAdminSupabaseClient();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  await (admin.from("services") as any);
// eslint-disable-next-line @typescript-eslint/no-explicit-any
  await (admin.from("audit_logs") as any).insert({ user_id: user.id, action: "create", entity_type: "services", entity_id: data.id, new_values: parsed });
  revalidatePath("/sauna-steam");
  revalidatePath("/admin/services");
}

export async function updateService(id: string, formData: FormData) {
  const { user } = await requireRole(["super_admin", "manager", "department_staff"]);
  const profile = await requireProfileDepartment();
  const parsed = schema.parse(Object.fromEntries(formData));
  const supabase = await createServerSupabaseClient();
  const { data: old } = await supabase.from("services").select("*").eq("id", id).single();
  assertDepartmentOwnership(profile.role, profile.department_id, old?.department_id ?? parsed.department_id);
  const { error } = await supabase.from("services").update(parsed).eq("id", id);
  if (error) throw new Error(error.message);
  if (old?.image_url !== parsed.image_url) await removeImageIfUnreferenced(old?.image_url);
  const admin = createAdminSupabaseClient();
// eslint-disable-next-line @typescript-eslint/no-explicit-any
  await (admin.from("audit_logs") as any).insert({ user_id: user.id, action: "update", entity_type: "services", entity_id: id, old_values: old, new_values: parsed });
  revalidatePath("/sauna-steam");
  revalidatePath("/admin/services");
}

export async function toggleServicePublished(id: string, published: boolean) {
  const { user } = await requireRole(["super_admin", "manager", "department_staff"]);
  const profile = await requireProfileDepartment();
  const supabase = await createServerSupabaseClient();
  const { data: row } = await supabase.from("services").select("department_id").eq("id", id).single();
  assertDepartmentOwnership(profile.role, profile.department_id, row?.department_id);
  const { error } = await supabase.from("services").update({ published }).eq("id", id);
  if (error) throw new Error(error.message);
  const admin = createAdminSupabaseClient();
// eslint-disable-next-line @typescript-eslint/no-explicit-any
  await (admin.from("audit_logs") as any).insert({ user_id: user.id, action: "toggle_published", entity_type: "services", entity_id: id, new_values: { published } });
  revalidatePath("/sauna-steam");
  revalidatePath("/admin/services");
}


