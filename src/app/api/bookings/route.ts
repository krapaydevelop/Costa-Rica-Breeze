import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { createHash } from "node:crypto";
import { isSupabaseConfigured } from "@/lib/env";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { BUSINESS } from "@/lib/site-settings";
import { isRateLimited, rateLimitResponse } from "@/lib/rate-limit";
import { notifyLead } from "@/lib/whatsapp/lead-notifications";
import { buildWaMeLink } from "@/lib/whatsapp/client";

const schema = z.object({
  customer_name: z.string().trim().min(2).max(100),
  phone: z.string().trim().min(7).max(20).regex(/^[0-9 +()-]{7,20}$/),
  email: z.string().email().optional().or(z.literal("")),
  requested_date: z.string().optional(),
  requested_time: z.string().optional(),
  party_size: z.string().optional(),
  customer_message: z.string().max(1000).optional(),
  website: z.string().optional(),
  department_id: z.string().uuid().optional(),
  booking_type: z
    .enum([
      "restaurant",
      "bar",
      "sauna",
      "salon",
      "barbershop",
      "car_wash",
      "event",
      "general",
    ])
    .default("general"),
});

function ipHash(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for") ?? "";
  const ip = forwarded.split(",")[0]?.trim() || "unknown";
  return createHash("sha256").update(ip).digest("hex");
}

export async function POST(req: NextRequest) {
  if (isRateLimited(req, "bookings")) return rateLimitResponse();

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid input", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  if (parsed.data.website && parsed.data.website.length > 0) {
    return NextResponse.json({ error: "Rejected" }, { status: 400 });
  }

  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      {
        error:
          `Booking system not yet configured. Please call ${BUSINESS.phoneDisplay}.`,
      },
      { status: 503 }
    );
  }

  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase.rpc("create_booking", {
    payload: {
      booking_type: parsed.data.booking_type,
      customer_name: parsed.data.customer_name,
      phone: parsed.data.phone,
      email: parsed.data.email || null,
      requested_date: parsed.data.requested_date || null,
      requested_time: parsed.data.requested_time || null,
      party_size: parsed.data.party_size || null,
      customer_message: parsed.data.customer_message || null,
      department_id: parsed.data.department_id || null,
      ip_hash: ipHash(req),
    },
  });

  if (error) {
    return NextResponse.json(
      { error: `Unable to save booking. Please call ${BUSINESS.phoneDisplay}.` },
      { status: 500 }
    );
  }

  const result = data as { reference: string; duplicate: boolean };
  let whatsappDelivered = false;
  let whatsappFallbackUrl: string | undefined = buildWaMeLink(BUSINESS.whatsappE164, `Hello Costa Rica Breeze, I submitted a booking request. Reference: ${result.reference}.`);
  if (!result.duplicate) {
    try {
      const notification = await notifyLead("booking", result.reference);
      whatsappDelivered = notification.delivered;
      whatsappFallbackUrl = notification.fallbackUrl;
    } catch {
      // Booking receipt remains successful even when notification configuration is unavailable.
    }
  }
  return NextResponse.json({ ...result, whatsappDelivered, whatsappFallbackUrl }, {
    status: result.duplicate ? 409 : 201,
    headers: { "Cache-Control": "no-store, private" },
  });
}
