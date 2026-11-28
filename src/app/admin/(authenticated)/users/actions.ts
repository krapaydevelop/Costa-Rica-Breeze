"use server";
import { requireRole } from "@/lib/auth/session";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import { revalidatePath } from "next/cache";

import { assertCanToggleActive } from "./guards";

export async function toggleUserActive(userId: string, active: boolean) {
  const { user } = await requireRole(["super_admin"]);
  const admin = createAdminSupabaseClient();
  const { data: target } = await (admin.from("profiles") as any).select("role").eq("id", userId).single(); // eslint-disable-line @typescript-eslint/no-explicit-any

  let otherActiveSaCount = 0;
  if (target?.role === "super_admin" && !active) {
    const { count } = await admin.from("profiles").select("id", { count: "exact", head: true }).eq("role", "super_admin").eq("active", true).neq("id", userId);
    otherActiveSaCount = count ?? 0;
  }

  assertCanToggleActive(user, { id: userId, role: target?.role ?? "" }, active, otherActiveSaCount);

  const { error } = await (admin.from("profiles") as any).update({ active }).eq("id", userId); // eslint-disable-line @typescript-eslint/no-explicit-any
  if (error) throw new Error(error.message);

  await (admin.from("audit_logs") as any).insert({ user_id: user.id, action: active ? "activate" : "deactivate", entity_type: "profiles", entity_id: userId, new_values: { active } }); // eslint-disable-line @typescript-eslint/no-explicit-any
  revalidatePath("/admin/users");
}


