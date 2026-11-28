import { createClient } from "@supabase/supabase-js";

if (process.env.TEST_USERS_ALLOWED !== "true") {
  console.error("TEST_USERS_ALLOWED must be set to 'true' to run this script.");
  process.exit(1);
}

const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;
const supabase = createClient(url, serviceKey, { auth: { autoRefreshToken: false, persistSession: false } });

const users = [
  { email: "test-super@costa-rica-breeze.test", role: "super_admin", department: null },
  { email: "test-staff-restaurant@costa-rica-breeze.test", role: "department_staff", department: "restaurant" },
  { email: "test-staff-bar@costa-rica-breeze.test", role: "department_staff", department: "bar-nightclub" },
  { email: "test-manager@costa-rica-breeze.test", role: "manager", department: null },
];

async function main() {
  for (const u of users) {
    const { data: existing } = await supabase.auth.admin.listUsers();
    if (existing?.users.find((x) => x.email === u.email)) {
      console.log("skip existing", u.email);
      continue;
    }
    const { data: created, error } = await supabase.auth.admin.createUser({ email: u.email, email_confirm: true, password: "TestPass123!" });
    if (error || !created?.user) { console.error("create failed", u.email, error?.message); continue; }
    await supabase.from("profiles").insert({ id: created.user.id, email: u.email, role: u.role, department_id: u.department ? (await supabase.from("departments").select("id").eq("slug", u.department).single()).data?.id : null, active: true });
    console.log("created", u.email);
  }
}
main().catch((e) => { console.error(e); process.exit(1); });
