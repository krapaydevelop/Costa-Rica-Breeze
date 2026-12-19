import { loadEnv } from "vite";
import { createClient } from "@supabase/supabase-js";
import { writeFileSync, unlinkSync } from "node:fs";
import { testTokensPath } from "./rls/token-path";
import { assertIsolatedTestEnvironment } from "./test-environment-guard";

const env = loadEnv("test", process.cwd(), "");
Object.assign(process.env, env);

const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;
const password = process.env.TEST_USER_PASSWORD!;

const USERS = [
  "test-staff-restaurant@costa-rica-breeze.test",
  "test-staff-bar@costa-rica-breeze.test",
  "test-super@costa-rica-breeze.test",
  "test-manager@costa-rica-breeze.test",
];

async function signInWithRetry(email: string, maxAttempts = 3): Promise<{ access_token: string; refresh_token: string }> {
  const c = createClient(url, anonKey);
  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    const { data, error } = await c.auth.signInWithPassword({ email, password });
    if (!error && data.session) {
      return {
        access_token: data.session.access_token,
        refresh_token: data.session.refresh_token,
      };
    }
    if (attempt < maxAttempts - 1) {
      const delay = [250, 1000, 3000][attempt] ?? 3000;
      await new Promise((r) => setTimeout(r, delay));
    }
  }
  throw new Error(`signIn failed for ${email} after ${maxAttempts} attempts`);
}

export default async function globalSetup() {
  assertIsolatedTestEnvironment({
    supabaseUrl: url,
    environment: process.env.CRB_TEST_ENVIRONMENT,
    anonKey,
    serviceRoleKey: serviceKey,
    testUserPassword: password,
  });
  const tokens: Record<string, { access_token: string; refresh_token: string }> = {};
  for (const email of USERS) {
    tokens[email] = await signInWithRetry(email);
  }
  writeFileSync(testTokensPath, JSON.stringify(tokens), { mode: 0o600 });
  return async () => {
    try { unlinkSync(testTokensPath); } catch {}
  };
}
