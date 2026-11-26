"use server";
import { z } from "zod";
import { requireRole } from "@/lib/auth/session";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import { revalidatePath } from "next/cache";

const schema = z.object({
  title: z.string().min(1),
  description: z.string().optional().nullable(),
  image_url: z.string().optional().nullable(),
  department_id: z.string().uuid().optional().nullable(),
  start_date: z.string(),
  end_date: z.string().optional().nullable(),
  status: z.string().default("active"),
  published: z.union([z.literal("on"), z.literal("true"), z.literal(""), z.undefined()]).transform((v) => v === "on" || v === "true"),
});

export async function createPromotion(formData: FormData) {
  const { user } = await requireRole(["super_admin", "manager"]);
  const parsed = schema.parse(Object.fromEntries(formData));
  const supabase = createServerSupabaseClient();
  const { data, error } = await supabase.from("promotions").insert(parsed).select("id").single();
  if (error) throw new Error(error.message);
  const admin = createAdminSupabaseClient();
// eslint-disable-next-line @typescript-eslint/no-explicit-any
  await (admin.from("audit_logs") as any).insert({ user_id: user.id, action: "create", entity_type: "promotions", entity_id: data.id, new_values: parsed });
  revalidatePath("/events");
  revalidatePath("/admin/promotions");
}

export async function updatePromotion(id: string, formData: FormData) {
  const { user } = await requireRole(["super_admin", "manager"]);
  const parsed = schema.parse(Object.fromEntries(formData));
  const supabase = createServerSupabaseClient();
  const { data: old } = await supabase.from("promotions").select("*").eq("id", id).single();
  const { error } = await supabase.from("promotions").update(parsed).eq("id", id);
  if (error) throw new Error(error.message);
  const admin = createAdminSupabaseClient();
// eslint-disable-next-line @typescript-eslint/no-explicit-any
  await (admin.from("audit_logs") as any).insert({ user_id: user.id, action: "update", entity_type: "promotions", entity_id: id, old_values: old, new_values: parsed });
  revalidatePath("/events");
  revalidatePath("/admin/promotions");
}

export async function deletePromotion(id: string) {
  const { user } = await requireRole(["super_admin", "manager"]);
  const supabase = createServerSupabaseClient();
  const { data: old } = await supabase.from("promotions").select("*").eq("id", id).single();
  const { error } = await supabase.from("promotions").delete().eq("id", id);
  if (error) throw new Error(error.message);
  const admin = createAdminSupabaseClient();
// eslint-disable-next-line @typescript-eslint/no-explicit-any
  await (admin.from("audit_logs") as any).insert({ user_id: user.id, action: "delete", entity_type: "promotions", entity_id: id, old_values: old });
  revalidatePath("/events");
  revalidatePath("/admin/promotions");
}
