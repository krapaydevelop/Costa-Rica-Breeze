import { createBrowserClient } from "@supabase/ssr";
import {
  assertSupabaseConfigured,
  getSupabaseUrl,
  getSupabaseAnonKey,
} from "@/lib/env";

let browser: ReturnType<typeof createBrowserClient> | null = null;

export function createClientSupabaseClient() {
  assertSupabaseConfigured("client");
  if (!browser) {
    browser = createBrowserClient(getSupabaseUrl(), getSupabaseAnonKey());
  }
  return browser;
}
