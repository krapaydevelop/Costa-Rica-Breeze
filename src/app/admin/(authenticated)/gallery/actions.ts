"use server";
import { requireRole, requireProfileDepartment } from "@/lib/auth/session";
import { assertDepartmentOwnership } from "@/lib/auth/department-guard";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import { revalidatePath } from "next/cache";
import { removeImageIfUnreferenced } from "@/lib/storage/cleanup";

import { schema } from "./schema";

export async function createGalleryImage(formData: FormData) {
  const { user } = await requireRole(["super_admin", "manager", "department_staff"]);
  const profile = await requireProfileDepartment();
  const parsed = schema.parse(Object.fromEntries(formData));
  assertDepartmentOwnership(profile.role, profile.department_id, parsed.department_id ?? null);
  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase.from("gallery_images").insert(parsed).select("id").single();
  if (error) throw new Error(error.message);
  const admin = createAdminSupabaseClient();
// eslint-disable-next-line @typescript-eslint/no-explicit-any
  await (admin.from("audit_logs") as any).insert({ user_id: user.id, action: "create", entity_type: "gallery_images", entity_id: data.id, new_values: parsed });
  revalidatePath("/gallery");
  revalidatePath("/admin/gallery");
}

export async function updateGalleryImage(id: string, formData: FormData) {
  const { user } = await requireRole(["super_admin", "manager", "department_staff"]);
  const profile = await requireProfileDepartment();
  const parsed = schema.parse(Object.fromEntries(formData));
  const supabase = await createServerSupabaseClient();
  const { data: old } = await supabase.from("gallery_images").select("*").eq("id", id).single();
  assertDepartmentOwnership(profile.role, profile.department_id, old?.department_id ?? parsed.department_id);
  const { error } = await supabase.from("gallery_images").update(parsed).eq("id", id);
  if (error) throw new Error(error.message);
  if (old?.image_url !== parsed.image_url) await removeImageIfUnreferenced(old?.image_url);
  const admin = createAdminSupabaseClient();
// eslint-disable-next-line @typescript-eslint/no-explicit-any
  await (admin.from("audit_logs") as any).insert({ user_id: user.id, action: "update", entity_type: "gallery_images", entity_id: id, old_values: old, new_values: parsed });
  revalidatePath("/gallery");
  revalidatePath("/admin/gallery");
}

export async function deleteGalleryImage(id: string) {
  const { user } = await requireRole(["super_admin", "manager", "department_staff"]);
  const profile = await requireProfileDepartment();
  const supabase = await createServerSupabaseClient();
  const { data: old } = await supabase.from("gallery_images").select("*").eq("id", id).single();
  assertDepartmentOwnership(profile.role, profile.department_id, old?.department_id);
  const { error } = await supabase.from("gallery_images").delete().eq("id", id);
  if (error) throw new Error(error.message);
  await removeImageIfUnreferenced(old?.image_url);
  const admin = createAdminSupabaseClient();
// eslint-disable-next-line @typescript-eslint/no-explicit-any
  await (admin.from("audit_logs") as any).insert({ user_id: user.id, action: "delete", entity_type: "gallery_images", entity_id: id, old_values: old });
  revalidatePath("/gallery");
  revalidatePath("/admin/gallery");
}


