import { createClient } from "@supabase/supabase-js";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

interface Tokens {
  [email: string]: { access_token: string; refresh_token: string };
}

function loadTokens(): Tokens {
  const tokenFile = join(process.cwd(), ".test-tokens.json");
  return JSON.parse(readFileSync(tokenFile, "utf-8"));
}

export function signInAs(email: string) {
  const tokens = loadTokens();
  const token = tokens[email];
  if (!token) throw new Error(`No token for ${email}`);
  const c = createClient(url, anonKey, {
    global: { headers: { Authorization: `Bearer ${token.access_token}` } },
  });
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


