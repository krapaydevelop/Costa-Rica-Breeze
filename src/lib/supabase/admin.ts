import { createClient } from "@supabase/supabase-js";
import { getSupabaseUrl, getServiceRoleKey } from "@/lib/env";
import type { Database } from "@/types/database";

if (typeof window !== "undefined") {
  throw new Error(
    "lib/supabase/admin.ts must never be imported on the client"
  );
}

let adminClient: ReturnType<typeof createClient<Database>> | null = null;

export function createAdminSupabaseClient() {
  if (!adminClient) {
    adminClient = createClient<Database>(getSupabaseUrl(), getServiceRoleKey(), {
      auth: { autoRefreshToken: false, persistSession: false },
    });
  }
  return adminClient;
}
