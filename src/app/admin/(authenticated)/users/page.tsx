export const dynamic = 'force-dynamic';

import { createServerSupabaseClient } from "@/lib/supabase/server";
import { toggleUserActive } from "./actions";

export default async function UsersPage() {
  const supabase = await createServerSupabaseClient();
  const { data: items } = await supabase.from("profiles").select("id, full_name, email, role, department_id, active, created_at").order("created_at", { ascending: false });
  return (
    <div>
      <h1 className="text-2xl font-semibold">Users</h1>
      <p className="mt-2 text-sm text-surface-charcoal/60">To add new users, use the bootstrap script or ask a super administrator.</p>
      <table className="mt-6 w-full text-sm">
        <thead><tr className="border-b text-left"><th className="py-2">Name</th><th>Email</th><th>Role</th><th>Active</th><th></th></tr></thead>
        <tbody>
          {(items ?? []).map((it) => (
            <tr key={it.id} className="border-b">
              <td className="py-2">{it.full_name ?? "—"}</td>
              <td>{it.email}</td>
              <td>{it.role}</td>
              <td>{it.active ? "Yes" : "No"}</td>
              <td>
                <form action={async () => { "use server"; await toggleUserActive(it.id, !it.active); }}>
                  <button type="submit" className="text-brand-emerald">{it.active ? "Deactivate" : "Activate"}</button>
                </form>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
