import { createBrowserClient } from "@supabase/ssr";
import {
  getSupabaseUrl,
  getSupabaseAnonKey,
  isSupabaseConfigured,
} from "@/lib/env";

let browser: ReturnType<typeof createBrowserClient> | null = null;

export function createClientSupabaseClient() {
  if (!isSupabaseConfigured()) {
    throw new Error("Supabase not configured");
  }
  if (!browser) {
    browser = createBrowserClient(getSupabaseUrl(), getSupabaseAnonKey());
  }
  return browser;
}
