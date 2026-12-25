import { NextRequest, NextResponse } from "next/server";
import { getAdminSession, requireAdminRole } from "@/lib/admin/auth-guard";
import { ROLES } from "@/lib/auth/roles";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import { updateCategorySchema, updateSchema, slugify } from "@/lib/updates/schema";
import { enqueueAndTrySendWhatsApp } from "@/lib/whatsapp/outbox";
import { BUSINESS } from "@/lib/site-settings";

const adminRoles = ["super_admin", "manager"] as const;
const categories = updateCategorySchema.options;
const statuses = ["draft", "published", "archived"] as const;

function json(body: unknown, status = 200) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store, private" } });
}

async function uniqueSlug(base: string, excludeId?: string) {
  const admin = createAdminSupabaseClient();
  let candidate = base;
  for (let suffix = 2; suffix < 1000; suffix += 1) {
    let query = admin.from("updates").select("id").eq("slug", candidate);
    if (excludeId) query = query.neq("id", excludeId);
    const { data, error } = await query.maybeSingle();
    if (error) throw new Error("Unable to check update slug");
    if (!data) return candidate;
    const suffixText = `-${suffix}`;
    candidate = `${base.slice(0, 120 - suffixText.length).replace(/-+$/g, "")}${suffixText}`;
  }
  throw new Error("Unable to generate a unique update slug");
}

async function audit(session: { userId: string; email: string }, action: string, id: string, metadata: Record<string, string | boolean | null>) {
  const { error } = await createAdminSupabaseClient().from("admin_audit_logs").insert({
    actor_user_id: session.userId,
    actor_email: session.email || null,
    action,
    entity_type: "update",
    entity_id: id,
    metadata,
  });
  if (error) throw new Error("Update audit record could not be saved");
}

async function notifyPublished(id: string, title: string, slug: string) {
  try {
    const result = await enqueueAndTrySendWhatsApp({
      idempotencyKey: `update_published:${id}`,
      message: `New update published: ${title} — ${BUSINESS.canonicalBaseUrl}/updates/${slug}`,
      recipient: BUSINESS.whatsappE164,
    });
    return { delivered: result.delivered, outboxId: result.outboxId ?? null };
  } catch {
    return { delivered: false, outboxId: null };
  }
}

export async function GET(request: NextRequest) {
  const session = await getAdminSession();
  if (!requireAdminRole(session, [...ROLES])) return json({ error: "Unauthorized" }, 401);
  const params = request.nextUrl.searchParams;
  const status = params.get("status") ?? "all";
  const category = params.get("category") ?? "all";
  const page = Number(params.get("page") ?? 1);
  const pageSize = Number(params.get("pageSize") ?? 20);
  const q = (params.get("q") ?? "").replace(/[\u0000-\u001f]/g, " ").trim().slice(0, 100);
  if ((status !== "all" && !statuses.includes(status as (typeof statuses)[number])) || (category !== "all" && !categories.includes(category as (typeof categories)[number])) || !Number.isInteger(page) || page < 1 || !Number.isInteger(pageSize) || pageSize < 1 || pageSize > 100) {
    return json({ error: "Invalid update filters" }, 400);
  }
  let query = createAdminSupabaseClient().from("updates").select("id,slug,title,excerpt,category,status,pinned,published_at,expires_at,updated_at,cover_image", { count: "exact" }).order("updated_at", { ascending: false });
  if (status !== "all") query = query.eq("status", status);
  if (category !== "all") query = query.eq("category", category);
  if (q) query = query.ilike("title", `%${q.replace(/[%_]/g, "")}%`);
  const { data, error, count } = await query.range((page - 1) * pageSize, page * pageSize - 1);
  if (error) return json({ error: "Unable to load updates" }, 503);
  return json({ data, pagination: { page, pageSize, total: count ?? 0 } });
}

export async function POST(request: NextRequest) {
  const session = await getAdminSession();
  if (!requireAdminRole(session, [...adminRoles])) return json({ error: session ? "Forbidden" : "Unauthorized" }, session ? 403 : 401);
  let body: unknown;
  try { body = await request.json(); } catch { return json({ error: "Invalid JSON" }, 400); }
  const parsed = updateSchema.safeParse(body);
  if (!parsed.success) return json({ error: "Invalid update", details: parsed.error.flatten() }, 400);
  try {
    const input = parsed.data;
    const slug = await uniqueSlug(input.slug ? slugify(input.slug) : slugify(input.title));
    const publishedAt = input.status === "published" ? (input.published_at ?? new Date().toISOString()) : input.published_at ?? null;
    const { data, error } = await createAdminSupabaseClient().from("updates").insert({
      slug,
      title: input.title,
      excerpt: input.excerpt || null,
      body: input.body,
      cover_image: input.cover_image || null,
      category: input.category,
      status: input.status,
      pinned: input.pinned,
      published_at: publishedAt,
      expires_at: input.expires_at ?? null,
      author_user_id: session.userId,
    }).select("id,slug,title,excerpt,category,status,pinned,published_at,expires_at,updated_at,cover_image").single();
    if (error || !data) return json({ error: error?.code === "23505" ? "That update slug already exists" : "Unable to create update" }, error?.code === "23505" ? 409 : 500);
    let notification = { delivered: false, outboxId: null as string | null };
    if (data.status === "published") notification = await notifyPublished(data.id, data.title, data.slug);
    let auditLogged = true;
    try { await audit(session, "update_created", data.id, { status: data.status, category: data.category, pinned: data.pinned, whatsapp_delivered: notification.delivered }); }
    catch { auditLogged = false; }
    return json({ data, notification, auditLogged }, 201);
  } catch {
    return json({ error: "Unable to create update" }, 503);
  }
}
