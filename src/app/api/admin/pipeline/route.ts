import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import { safeCsv } from "@/lib/csv";
import { buildWaMeLink } from "@/lib/whatsapp/client";
import { canTransitionPipeline, databasePipelineStatus, normalizePipelineStatus, type PipelineStatus } from "@/lib/pipeline-status";

export const dynamic = "force-dynamic";
const statuses = ["all", "new", "contacted", "confirmed", "completed", "cancelled"] as const;

async function getSession() {
  const supabase = await createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;
  const { data: profile } = await supabase.from("profiles").select("role,active").eq("id", user.id).maybeSingle();
  if (!profile?.active || !["super_admin", "manager", "department_staff"].includes(profile.role)) return null;
  return { supabase, user, role: profile.role as "super_admin" | "manager" | "department_staff" };
}

function noStore(body: unknown, status = 200, headers?: HeadersInit) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store, private", ...Object.fromEntries(new Headers(headers).entries()) } });
}

export async function GET(request: NextRequest) {
  const session = await getSession();
  if (!session) return noStore({ error: "Unauthorized" }, 401);
  const url = request.nextUrl;
  const status = url.searchParams.get("status") ?? "all";
  const page = Number(url.searchParams.get("page") ?? 1);
  const pageSize = Number(url.searchParams.get("pageSize") ?? 25);
  const service = url.searchParams.get("service")?.trim() ?? "";
  const q = (url.searchParams.get("q") ?? "").trim().replace(/[^a-zA-Z0-9 +@-]/g, "").slice(0, 80);
  const from = url.searchParams.get("from");
  const to = url.searchParams.get("to");
  if (!statuses.includes(status as (typeof statuses)[number]) || !Number.isInteger(page) || page < 1 || page > 10000 || !Number.isInteger(pageSize) || pageSize < 1 || pageSize > 100) {
    return noStore({ error: "Invalid pipeline query" }, 400);
  }

  let query = session.supabase.from("admin_unified_pipeline").select("*", { count: "exact" }).order("created_at", { ascending: false });
  if (status !== "all") query = query.eq("status", status);
  if (service) query = query.ilike("service", `%${service.replace(/[%_]/g, "")}%`);
  if (q) query = query.or(`name.ilike.%${q}%,phone.ilike.%${q}%,service.ilike.%${q}%`);
  if (from) {
    const date = new Date(from);
    if (Number.isNaN(date.getTime())) return noStore({ error: "Invalid date filter" }, 400);
    query = query.gte("created_at", date.toISOString());
  }
  if (to) {
    const date = new Date(to);
    if (Number.isNaN(date.getTime())) return noStore({ error: "Invalid date filter" }, 400);
    if (/^\d{4}-\d{2}-\d{2}$/.test(to)) date.setUTCHours(23, 59, 59, 999);
    query = query.lte("created_at", date.toISOString());
  }
  const { data, error, count } = await query.range((page - 1) * pageSize, page * pageSize - 1);
  if (error) return noStore({ error: "Pipeline data is unavailable" }, 503);
  const rows = (data ?? []).map((row) => ({ ...row, whatsapp_customer_link: buildWaMeLink(String(row.phone ?? ""), `Hello ${String(row.name ?? "")}, Costa Rica Breeze has received your ${String(row.service ?? "") } request.`) }));
  if (url.searchParams.get("format") === "csv") {
    const columns = ["created_at", "record_type", "name", "phone", "email", "service", "preferred_date", "preferred_time", "party_size", "status", "message"] as const;
    const csv = safeCsv([...columns], rows.map((row) => columns.map((key) => String(row[key] ?? ""))));
    return new NextResponse(csv, { headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": 'attachment; filename="costa-rica-breeze-pipeline.csv"', "Cache-Control": "no-store, private" } });
  }
  const summaryEntries = await Promise.all(statuses.slice(1).map(async (item) => {
    const { count: itemCount } = await session.supabase.from("admin_unified_pipeline").select("id", { count: "exact", head: true }).eq("status", item);
    return [item, itemCount ?? 0] as const;
  }));
  return noStore({ data: rows, pagination: { page, pageSize, total: count ?? 0 }, summary: Object.fromEntries(summaryEntries) });
}

const patchSchema = z.object({
  record_type: z.enum(["booking", "enquiry"]),
  id: z.string().uuid(),
  status: z.enum(["new", "contacted", "confirmed", "completed", "cancelled"]).optional(),
});

export async function PATCH(request: NextRequest) {
  const session = await getSession();
  if (!session) return noStore({ error: "Unauthorized" }, 401);
  if (session.role === "department_staff") return noStore({ error: "Forbidden" }, 403);
  let body: unknown;
  try { body = await request.json(); } catch { return noStore({ error: "Invalid request" }, 400); }
  const parsed = patchSchema.safeParse(body);
  if (!parsed.success || !parsed.data.status) return noStore({ error: "Invalid update" }, 400);
  const { record_type: recordType, id, status: next } = parsed.data;
  const table = recordType === "booking" ? "bookings" : "enquiries";
  const statusColumn = recordType === "booking" ? "status" : "status";
  const { data: current, error: readError } = await session.supabase.from(table).select("status,department_id").eq("id", id).maybeSingle();
  if (readError || !current) return noStore({ error: "Record not found" }, 404);
  const from = normalizePipelineStatus(recordType, current.status) as PipelineStatus;
  if (!canTransitionPipeline(recordType, from, next)) return noStore({ error: "That status change is not allowed" }, 409);
  const storedStatus = databasePipelineStatus(recordType, next);
  const { data: updated, error: updateError } = await session.supabase.from(table).update({ [statusColumn]: storedStatus }).eq("id", id).select("id,status,updated_at").single();
  if (updateError || !updated) return noStore({ error: "Unable to update record" }, 403);
  try {
    await createAdminSupabaseClient().from("admin_audit_logs").insert({
      actor_user_id: session.user.id,
      actor_email: session.user.email,
      action: "pipeline_status_update",
      entity_type: recordType,
      entity_id: id,
      metadata: { from, to: next },
    });
  } catch {
    // The existing status update remains visible; failure does not leak customer information.
  }
  return noStore({ data: updated });
}
