import { createClient } from "@supabase/supabase-js";
import { randomBytes } from "node:crypto";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const email = process.env.ADMIN_BOOTSTRAP_EMAIL;

if (!url || !serviceKey) {
  console.error("NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY must be set");
  process.exit(1);
}
if (!email) {
  console.error("ADMIN_BOOTSTRAP_EMAIL must be set");
  process.exit(1);
}

const supabase = createClient(url, serviceKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

async function main() {
  const { count } = await supabase
    .from("profiles")
    .select("*", { count: "exact", head: true })
    .eq("role", "super_admin");
  if ((count ?? 0) > 0) {
    console.error("A super_admin already exists. Bootstrap is complete. Use /admin/users to create additional accounts.");
    process.exit(1);
  }

  const password = randomBytes(24).toString("base64url");
  const { data: created, error: createErr } = await supabase.auth.admin.createUser({
    email: email as string,
    password,
    email_confirm: true,
  });
  if (createErr || !created?.user) {
    console.error("createUser failed:", createErr?.message);
    process.exit(1);
  }
  const userId = created.user.id;

  const { error: profileErr } = await supabase.from("profiles").insert({
    id: userId,
    email: email as string,
    role: "super_admin",
    active: true,
  });
  if (profileErr) {
    console.error("profile insert failed:", profileErr.message);
    process.exit(1);
  }

  await supabase.from("audit_logs").insert({
    user_id: userId,
    action: "bootstrap_admin",
    entity_type: "profiles",
    entity_id: userId,
    new_values: { email: email as string, role: "super_admin" },
  });

  const { data: link, error: linkErr } = await supabase.auth.admin.generateLink({
    type: "recovery",
    email: email as string,
  });
  if (linkErr || !link?.properties?.action_link) {
    console.error("generateLink failed:", linkErr?.message);
    process.exit(1);
  }
  console.log("Recovery link (use to set password):");
  console.log(link.properties.action_link);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
