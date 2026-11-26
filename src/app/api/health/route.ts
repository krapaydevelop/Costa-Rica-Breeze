import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    ok: true,
    version: process.env.npm_package_version ?? "0.1.0",
    checks: {
      supabase_url: Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL),
      supabase_anon: Boolean(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY),
      supabase_service: Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY),
      node_env: process.env.NODE_ENV ?? "unknown",
    },
  });
}
