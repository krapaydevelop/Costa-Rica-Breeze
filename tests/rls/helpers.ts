import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

export async function signInAs(email: string) {
  const c = createClient(url, anonKey, { auth: { persistSession: false, autoRefreshToken: false } });
  const password = process.env.TEST_USER_PASSWORD;
  if (!password) throw new Error("TEST_USER_PASSWORD not set");
  const { error } = await c.auth.signInWithPassword({ email, password });
  if (error) throw new Error(`Unable to sign in test account: ${email}`);
  return c;
}

export function createAdminClient() {
  return createClient(url, serviceKey);
}

export async function getDepartmentId(slug: string): Promise<string> {
  const admin = createAdminClient();
  const { data, error } = await admin.from("departments").select("id").eq("slug", slug).single();
  if (error || !data) throw new Error(`department not found: ${slug}`);
  return data.id;
}


