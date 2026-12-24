export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

import { NextResponse } from "next/server";
import { requireRole } from "@/lib/auth/session";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { safeCsv } from "@/lib/csv";
import { writeAuditLog } from "@/lib/audit";

export async function GET(request: Request) {
  const { user } = await requireRole(["super_admin", "manager"]);
  const supabase = await createServerSupabaseClient();

  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status");
  const department = searchParams.get("department");
  const from = searchParams.get("from");
  const to = searchParams.get("to");

  let query = supabase.from("bookings").select("*").order("created_at", { ascending: false });
  if (status) query = query.eq("status", status);
  if (department) query = query.eq("department_id", department);
  if (from) query = query.gte("created_at", from);
  if (to) query = query.lte("created_at", to);

  const { data, error } = await query;
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  const headers = ["reference_number", "customer_name", "phone", "email", "department_id", "booking_type", "requested_date", "party_size", "status", "seen", "created_at"];
  const rows = (data ?? []).map((b: Record<string, unknown>) => [
    String(b.reference_number ?? ""),
    String(b.customer_name ?? ""),
    String(b.phone ?? ""),
    String(b.email ?? ""),
    String(b.department_id ?? ""),
    String(b.booking_type ?? ""),
    String(b.requested_date ?? ""),
    String(b.party_size ?? ""),
    String(b.status ?? ""),
    String(b.seen ?? false),
    String(b.created_at ?? ""),
  ]);

  const csv = safeCsv(headers, rows);

  await writeAuditLog({
    user_id: user.id,
    action: "export_csv",
    entity_type: "bookings",
    entity_id: "bulk",
    old_values: null,
    new_values: { filters: { status, department, from, to }, row_count: rows.length },
  });

  const date = new Date().toISOString().slice(0, 10);
  return new NextResponse(csv, {
    status: 200,
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="bookings-${date}.csv"`,
    },
  });
}
