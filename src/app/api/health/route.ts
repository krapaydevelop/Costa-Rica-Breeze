import { NextResponse } from "next/server";

/**
 * Health endpoint. Reports readiness as a single boolean — never which env vars
 * are set. Returns 503 when required Supabase env vars are missing so the
 * deploy pipeline can detect a misconfigured deploy loudly. No per-var
 * disclosure: uptime monitors check status 200 / ok:true only.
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
    },
    { status: ok ? 200 : 503 }
  );
}
