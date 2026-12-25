import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getAdminSession, requireAdminRole } from "@/lib/admin/auth-guard";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import { updatePatchSchema, slugify } from "@/lib/updates/schema";
import { enqueueAndTrySendWhatsApp } from "@/lib/whatsapp/outbox";
import { BUSINESS } from "@/lib/site-settings";
import type { Database } from "@/types/database";

type Context = { params: Promise<{ id: string }> };
function json(body: unknown, status = 200) { return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store, private" } }); }

export async function GET(_request: NextRequest, context: Context) {
  const session = await getAdminSession();
  if (!session) return json({ error: "Unauthorized" }, 401);
  const { id } = await context.params;
  if (!z.string().uuid().safeParse(id).success) return json({ error: "Invalid update id" }, 400);
  const { data, error } = await createAdminSupabaseClient().from("updates").select("id,slug,title,excerpt,body,cover_image,category,status,pinned,published_at,expires_at,updated_at").eq("id", id).maybeSingle();
  if (error) return json({ error: "Unable to load update" }, 503);
  if (!data) return json({ error: "Update not found" }, 404);
  return json({ data });
}

async function logAdminUpdate(session: { userId: string; email: string }, action: string, id: string, metadata: Record<string, string | boolean | null>) {
  const { error } = await createAdminSupabaseClient().from("admin_audit_logs").insert({ actor_user_id: session.userId, actor_email: session.email || null, action, entity_type: "update", entity_id: id, metadata });
  if (error) throw new Error("Audit write failed");
}

async function notifyPublished(id: string, title: string, slug: string) {
  try {
    const result = await enqueueAndTrySendWhatsApp({ idempotencyKey: `update_published:${id}`, message: `New update published: ${title} — ${BUSINESS.canonicalBaseUrl}/updates/${slug}`, recipient: BUSINESS.whatsappE164 });
    return result.delivered;
  } catch { return false; }
}

async function uniqueSlug(base: string, id: string) {
  const admin = createAdminSupabaseClient();
  let candidate = base;
  for (let suffix = 2; suffix < 1000; suffix += 1) {
    const { data, error } = await admin.from("updates").select("id").eq("slug", candidate).neq("id", id).maybeSingle();
    if (error) throw new Error("Slug check failed");
    if (!data) return candidate;
    const tail = `-${suffix}`;
    candidate = `${base.slice(0, 120 - tail.length).replace(/-+$/g, "")}${tail}`;
  }
  throw new Error("Slug generation failed");
}

export async function PATCH(request: NextRequest, context: Context) {
  const session = await getAdminSession();
  if (!session) return json({ error: "Unauthorized" }, 401);
  if (!requireAdminRole(session, ["super_admin", "manager"])) return json({ error: "Forbidden" }, 403);
  const { id } = await context.params;
  if (!z.string().uuid().safeParse(id).success) return json({ error: "Invalid update id" }, 400);
  let body: unknown;
  try { body = await request.json(); } catch { return json({ error: "Invalid JSON" }, 400); }
  const parsed = updatePatchSchema.safeParse(body);
  if (!parsed.success || Object.keys(parsed.data).length === 0) return json({ error: "Invalid update changes" }, 400);
  const admin = createAdminSupabaseClient();
  const { data: current, error: currentError } = await admin.from("updates").select("id,slug,title,status,published_at").eq("id", id).maybeSingle();
  if (currentError) return json({ error: "Unable to load update" }, 503);
  if (!current) return json({ error: "Update not found" }, 404);
  try {
    const input = parsed.data;
    const patch: Database["public"]["Tables"]["updates"]["Update"] = {};
    if (input.title !== undefined) patch.title = input.title;
    if (input.excerpt !== undefined) patch.excerpt = input.excerpt || null;
    if (input.body !== undefined) patch.body = input.body;
    if (input.cover_image !== undefined) patch.cover_image = input.cover_image || null;
    if (input.category !== undefined) patch.category = input.category;
    if (input.status !== undefined) patch.status = input.status;
    if (input.pinned !== undefined) patch.pinned = input.pinned;
    if (input.published_at !== undefined) patch.published_at = input.published_at;
    if (input.expires_at !== undefined) patch.expires_at = input.expires_at;
    const nextStatus = input.status ?? current.status;
    if (nextStatus === "published" && !input.published_at && !current.published_at) patch.published_at = new Date().toISOString();
    if (input.slug !== undefined || input.title !== undefined) patch.slug = await uniqueSlug(slugify(input.slug ?? input.title ?? current.slug), id);
    patch.updated_at = new Date().toISOString();
    const { data, error } = await admin.from("updates").update(patch).eq("id", id).select("id,slug,title,excerpt,category,status,pinned,published_at,expires_at,updated_at,cover_image").single();
    if (error || !data) return json({ error: error?.code === "23505" ? "That update slug already exists" : "Unable to update item" }, error?.code === "23505" ? 409 : 500);
    let delivered = false;
    if (current.status !== "published" && data.status === "published") delivered = await notifyPublished(data.id, data.title, data.slug);
    let auditLogged = true;
    try { await logAdminUpdate(session, "update_updated", id, { from: current.status, to: data.status, category: data.category, pinned: data.pinned, whatsapp_delivered: delivered }); }
    catch { auditLogged = false; }
    return json({ data, notification: { delivered }, auditLogged });
  } catch {
    return json({ error: "Unable to update item" }, 503);
  }
}

export async function DELETE(request: NextRequest, context: Context) {
  const session = await getAdminSession();
  if (!session) return json({ error: "Unauthorized" }, 401);
  if (session.role !== "super_admin") return json({ error: "Forbidden" }, 403);
  const { id } = await context.params;
  if (!z.string().uuid().safeParse(id).success) return json({ error: "Invalid update id" }, 400);
  const admin = createAdminSupabaseClient();
  const { data: current, error: readError } = await admin.from("updates").select("id,status").eq("id", id).maybeSingle();
  if (readError) return json({ error: "Unable to load update" }, 503);
  if (!current) return json({ error: "Update not found" }, 404);
  const hard = request.nextUrl.searchParams.get("hard") === "1";
  if (hard) {
    const { error } = await admin.from("updates").delete().eq("id", id);
    if (error) return json({ error: "Unable to delete update" }, 500);
  } else {
    const { error } = await admin.from("updates").update({ status: "archived", pinned: false, updated_at: new Date().toISOString() }).eq("id", id);
    if (error) return json({ error: "Unable to archive update" }, 500);
  }
  let auditLogged = true;
  try { await logAdminUpdate(session, hard ? "update_deleted" : "update_archived", id, { previous_status: current.status, hard }); } catch { auditLogged = false; }
  return json({ ok: true, status: hard ? "deleted" : "archived", auditLogged });
}
