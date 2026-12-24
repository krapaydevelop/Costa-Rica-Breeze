"use server";
import { requireRole } from "@/lib/auth/session";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import { revalidatePath } from "next/cache";

import { schema } from "./schema";

export async function updateSiteSettings(formData: FormData) {
  const { user } = await requireRole(["super_admin", "manager"]);
  const parsed = schema.parse(Object.fromEntries(formData));
  const supabase = await createServerSupabaseClient();
  const { data: old } = await supabase.from("site_settings_public").select("*").eq("id", 1).single();
  const { error } = await supabase.from("site_settings_public").update(parsed).eq("id", 1);
  if (error) throw new Error(error.message);
  const admin = createAdminSupabaseClient();
// eslint-disable-next-line @typescript-eslint/no-explicit-any
  await (admin.from("audit_logs") as any).insert({ user_id: user.id, action: "update", entity_type: "site_settings_public", entity_id: "1", old_values: old, new_values: parsed });
  revalidatePath("/");
  revalidatePath("/", "layout");
  revalidatePath("/admin/settings");
}


