import { createServerSupabaseClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export type Role = "super_admin" | "manager" | "department_staff";

export async function getCurrentUser() {
  const supabase = createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();
  return user;
}

export async function requireUser() {
  const user = await getCurrentUser();
  if (!user) redirect("/admin/login");
  return user;
}

export async function currentRole(): Promise<Role | null> {
  const supabase = createServerSupabaseClient();
  const { data } = await supabase.rpc("current_user_role");
  return (data as Role) ?? null;
}

export async function requireRole(allowed: Role | Role[]) {
  const user = await requireUser();
  const role = await currentRole();
  const allowedList = Array.isArray(allowed) ? allowed : [allowed];
  if (!role || !allowedList.includes(role)) {
    redirect("/admin/login");
  }
  // check active
  const supabase = createServerSupabaseClient();
  const { data: profile } = await supabase
    .from("profiles")
    .select("active")
    .eq("id", user.id)
    .maybeSingle();
  if (!profile?.active) {
    await supabase.auth.signOut();
    redirect("/admin/login");
  }
  return { user, role };
}
