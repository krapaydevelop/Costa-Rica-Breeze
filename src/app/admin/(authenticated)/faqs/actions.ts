"use server";
import { z } from "zod";
import { requireRole } from "@/lib/auth/session";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import { revalidatePath } from "next/cache";

const schema = z.object({
  question: z.string().min(1),
  answer: z.string().min(1),
  department_id: z.string().uuid().optional().nullable(),
  display_order: z.coerce.number().int().default(0),
  published: z.union([z.literal("on"), z.literal("true"), z.literal(""), z.undefined()]).transform((v) => v === "on" || v === "true"),
});

export async function createFaq(formData: FormData) {
  const { user } = await requireRole(["super_admin", "manager"]);
  const parsed = schema.parse(Object.fromEntries(formData));
  const supabase = createServerSupabaseClient();
  const { data, error } = await supabase.from("faqs").insert(parsed).select("id").single();
  if (error) throw new Error(error.message);
  const admin = createAdminSupabaseClient();
// eslint-disable-next-line @typescript-eslint/no-explicit-any
  await (admin.from("audit_logs") as any).insert({ user_id: user.id, action: "create", entity_type: "faqs", entity_id: data.id, new_values: parsed });
  revalidatePath("/contact");
  revalidatePath("/admin/faqs");
}

export async function updateFaq(id: string, formData: FormData) {
  const { user } = await requireRole(["super_admin", "manager"]);
  const parsed = schema.parse(Object.fromEntries(formData));
  const supabase = createServerSupabaseClient();
  const { data: old } = await supabase.from("faqs").select("*").eq("id", id).single();
  const { error } = await supabase.from("faqs").update(parsed).eq("id", id);
  if (error) throw new Error(error.message);
  const admin = createAdminSupabaseClient();
// eslint-disable-next-line @typescript-eslint/no-explicit-any
  await (admin.from("audit_logs") as any).insert({ user_id: user.id, action: "update", entity_type: "faqs", entity_id: id, old_values: old, new_values: parsed });
  revalidatePath("/contact");
  revalidatePath("/admin/faqs");
}

export async function deleteFaq(id: string) {
  const { user } = await requireRole(["super_admin", "manager"]);
  const supabase = createServerSupabaseClient();
  const { data: old } = await supabase.from("faqs").select("*").eq("id", id).single();
  const { error } = await supabase.from("faqs").delete().eq("id", id);
  if (error) throw new Error(error.message);
  const admin = createAdminSupabaseClient();
// eslint-disable-next-line @typescript-eslint/no-explicit-any
  await (admin.from("audit_logs") as any).insert({ user_id: user.id, action: "delete", entity_type: "faqs", entity_id: id, old_values: old });
  revalidatePath("/contact");
  revalidatePath("/admin/faqs");
}
