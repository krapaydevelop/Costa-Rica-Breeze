import { createClient } from "@supabase/supabase-js";
import { getSupabaseUrl, getServiceRoleKey } from "@/lib/env";

if (typeof window !== "undefined") {
  throw new Error(
    "lib/supabase/admin.ts must never be imported on the client"
  );
}

let adminClient: ReturnType<typeof createClient> | null = null;

export function createAdminSupabaseClient() {
  if (!adminClient) {
    adminClient = createClient(getSupabaseUrl(), getServiceRoleKey(), {
      auth: { autoRefreshToken: false, persistSession: false },
    });
  }
  return adminClient;
}
