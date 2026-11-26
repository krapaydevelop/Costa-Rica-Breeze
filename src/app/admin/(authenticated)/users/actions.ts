"use server";
import { requireRole } from "@/lib/auth/session";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import { revalidatePath } from "next/cache";

export async function toggleUserActive(userId: string, active: boolean) {
  const { user } = await requireRole(["super_admin"]);
  if (userId === user.id) {
    throw new Error("You cannot deactivate your own account.");
  }
  const admin = createAdminSupabaseClient();
  // last active SA check
// eslint-disable-next-line @typescript-eslint/no-explicit-any
// eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data: target } = await (admin.from("profiles") as any).select("role").eq("id", userId).single();
  if (target?.role === "super_admin" && !active) {
    const { count } = await admin.from("profiles").select("id", { count: "exact", head: true }).eq("role", "super_admin").eq("active", true).neq("id", userId);
    if ((count ?? 0) === 0) {
      throw new Error("Cannot deactivate the last active super administrator.");
    }
  }
  const supabase = createServerSupabaseClient();
  const { error } = await supabase.from("profiles").update({ active }).eq("id", userId);
  if (error) throw new Error(error.message);
// eslint-disable-next-line @typescript-eslint/no-explicit-any
// eslint-disable-next-line @typescript-eslint/no-explicit-any
  await (admin.from("audit_logs") as any).insert({ user_id: user.id, action: active ? "activate" : "deactivate", entity_type: "profiles", entity_id: userId, new_values: { active } });
  revalidatePath("/admin/users");
}

