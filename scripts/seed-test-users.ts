import { createClient } from "@supabase/supabase-js";

if (process.env.TEST_USERS_ALLOWED !== "true") {
  console.error("TEST_USERS_ALLOWED must be set to 'true' to run this script.");
  process.exit(1);
}

const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;
const password = process.env.TEST_USER_PASSWORD!;
if (!password) {
  console.error("TEST_USER_PASSWORD must be set.");
  process.exit(1);
}

const supabase = createClient(url, serviceKey, { auth: { autoRefreshToken: false, persistSession: false } });

const users = [
  { email: "test-super@costa-rica-breeze.test", role: "super_admin", department: null },
  { email: "test-staff-restaurant@costa-rica-breeze.test", role: "department_staff", department: "restaurant" },
  { email: "test-staff-bar@costa-rica-breeze.test", role: "department_staff", department: "bar-nightclub" },
  { email: "test-manager@costa-rica-breeze.test", role: "manager", department: null },
];

async function main() {
  const { data: existing } = await supabase.auth.admin.listUsers();
  const byEmail = new Map((existing?.users ?? []).map((u) => [u.email!, u]));

  for (const u of users) {
    let userId: string;
    const found = byEmail.get(u.email);
    if (found) {
      const { error } = await supabase.auth.admin.updateUserById(found.id, { password, email_confirm: true });
      if (error) { console.error("update failed", u.email, error.message); continue; }
      userId = found.id;
      console.log("updated", u.email);
    } else {
      const { data: created, error } = await supabase.auth.admin.createUser({ email: u.email, email_confirm: true, password });
      if (error || !created?.user) { console.error("create failed", u.email, error?.message); continue; }
      userId = created.user.id;
      console.log("created", u.email);
    }
    const deptId = u.department
      ? (await supabase.from("departments").select("id").eq("slug", u.department).single()).data?.id ?? null
      : null;
    const { error: profileErr } = await supabase.from("profiles").upsert(
      { id: userId, email: u.email, role: u.role, department_id: deptId, active: true },
      { onConflict: "id" }
    );
    if (profileErr) console.error("profile upsert failed", u.email, profileErr.message);
  }
}
main().catch((e) => { console.error(e); process.exit(1); });