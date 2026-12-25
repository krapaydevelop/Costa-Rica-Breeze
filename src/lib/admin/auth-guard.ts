import { createServerSupabaseClient } from "@/lib/supabase/server";
import type { Role } from "@/lib/auth/roles";

export type AdminSession = {
  userId: string;
  email: string;
  role: Role;
};

export async function getAdminSession(): Promise<AdminSession | null> {
  const supabase = await createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;
  const { data: profile } = await supabase.from("profiles").select("role,active").eq("id", user.id).maybeSingle();
  if (!profile?.active || !["super_admin", "manager", "department_staff"].includes(profile.role)) return null;
  return { userId: user.id, email: user.email ?? "", role: profile.role as Role };
}

export function requireAdminRole(session: AdminSession | null, allowed: Role[]): session is AdminSession {
  return Boolean(session && allowed.includes(session.role));
}
