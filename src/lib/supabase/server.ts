import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import {
  assertSupabaseConfigured,
  getSupabaseUrl,
  getSupabaseAnonKey,
} from "@/lib/env";

export function createServerSupabaseClient() {
  assertSupabaseConfigured("server");
  const cookieStore = cookies();
  return createServerClient(getSupabaseUrl(), getSupabaseAnonKey(), {
    cookies: {
      get: (name: string) => cookieStore.get(name)?.value,
      set: () => {},
      remove: () => {},
    },
  });
}
