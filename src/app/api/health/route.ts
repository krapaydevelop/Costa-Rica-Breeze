import { NextResponse } from "next/server";

/**
 * Health endpoint. Reports env readiness as booleans only — never values.
 * Returns 503 when a required var is missing so the deploy pipeline can
 * detect a missing-env deploy loudly instead of at admin-route request time.
 */
export async function GET() {
  const supabaseUrl = Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL);
  const supabaseAnonKey = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
  );
  const serviceKey = Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY);

  const ok = supabaseUrl && supabaseAnonKey && serviceKey;

  return NextResponse.json(
    {
      ok,
      version: process.env.npm_package_version ?? "0.1.0",
      env: {
        supabaseUrl,
        supabaseAnonKey,
        serviceKey,
      },
      node_env: process.env.NODE_ENV ?? "unknown",
    },
    { status: ok ? 200 : 503 }
  );
}
