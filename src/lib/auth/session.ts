import { createServerSupabaseClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export type Role = "super_admin" | "manager" | "department_staff";

export async function getCurrentUser() {
  const supabase = await createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();
  return user;
}

export async function requireUser() {
  const user = await getCurrentUser();
  if (!user) redirect("/admin/login");
  return user;
}

export async function currentRole(): Promise<Role | null> {
  const supabase = await createServerSupabaseClient();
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
  const supabase = await createServerSupabaseClient();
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

export async function requireProfileDepartment() {
  const { user } = await requireRole(["super_admin", "manager", "department_staff"]);
  const supabase = await createServerSupabaseClient();
  const { data } = await supabase
    .from("profiles")
    .select("role, department_id")
    .eq("id", user.id)
    .maybeSingle();
  if (!data) throw new Error("Profile not found for authenticated user.");
  return { role: data.role as Role, department_id: (data.department_id ?? null) as string | null };
}