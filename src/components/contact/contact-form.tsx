"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { BUSINESS, getWhatsAppUri } from "@/lib/site-settings";
import { CallLink, WhatsAppLink } from "@/components/analytics/tracked-links";
import { trackEvent } from "@/lib/analytics/events";

const DEPARTMENTS = [
  { slug: "restaurant", name: "Restaurant" },
  { slug: "bar-nightclub", name: "Bar & Nightclub" },
  { slug: "sauna-steam", name: "Sauna & Steam" },
  { slug: "salon-barbershop", name: "Salon & Barbershop" },
  { slug: "car-wash", name: "Car Wash" },
  { slug: "events", name: "Events" },
];

type Result =
  | { kind: "idle" }
  | { kind: "success"; reference: string; followUp: string }
  | { kind: "error"; message: string };

export function ContactForm() {
  const [result, setResult] = useState<Result>({ kind: "idle" });
  const [submitting, setSubmitting] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setResult({ kind: "idle" });
    const form = new FormData(e.currentTarget);
    const payload = {
      customer_name: String(form.get("customer_name") ?? "").trim(),
      phone: String(form.get("phone") ?? "").trim(),
      email: String(form.get("email") ?? "").trim(),
      department_id: String(form.get("department_id") ?? "") || undefined,
      subject: String(form.get("subject") ?? "").trim() || undefined,
      message: String(form.get("message") ?? "").trim(),
      website: String(form.get("website") ?? ""),
    };
    const followUp = getWhatsAppUri(`Hello Costa Rica Breeze, I submitted a website enquiry. Name: ${payload.customer_name}. Phone: ${payload.phone}. ${payload.subject ? `Subject: ${payload.subject}. ` : ""}${payload.message}`);
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (res.status === 201 && data.reference) {
        trackEvent("form_submit_success", { form: "contact" });
        setResult({ kind: "success", reference: data.reference, followUp: data.whatsappFallbackUrl ?? followUp });
      } else if (res.status === 409 && data.reference) {
        trackEvent("form_submit_success", { form: "contact" });
        setResult({ kind: "success", reference: data.reference, followUp: data.whatsappFallbackUrl ?? followUp });
      } else if (res.status === 503) {
        trackEvent("form_submit_error", { form: "contact", reason: "unavailable" });
        setResult({
          kind: "error",
          message:
            data.error ??
            `Enquiry system not yet configured. Please call ${BUSINESS.phoneDisplay}.`,
        });
      } else {
        trackEvent("form_submit_error", { form: "contact", reason: "rejected" });
        setResult({
          kind: "error",
          message: data.error ?? "Unable to submit your enquiry. Please try again.",
        });
      }
    } catch {
      trackEvent("form_submit_error", { form: "contact", reason: "network" });
      setResult({
        kind: "error",
        message: `Network error. Please call ${BUSINESS.phoneDisplay}.`,
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div>
        <Label htmlFor="customer_name">Your name</Label>
        <Input id="customer_name" name="customer_name" required minLength={2} maxLength={100} />
      </div>
      <div>
        <Label htmlFor="phone">Phone number</Label>
        <Input id="phone" name="phone" type="tel" required minLength={7} maxLength={20} />
      </div>
      <div>
        <Label htmlFor="email">Email (optional)</Label>
        <Input id="email" name="email" type="email" />
      </div>
      <div>
        <Label htmlFor="department_id">Department</Label>
        <select
          id="department_id"
          name="department_id"
          className="block w-full rounded border border-surface-charcoal/20 bg-surface-ivory px-3 py-2 text-sm"
        >
          <option value="">General enquiry</option>
          {DEPARTMENTS.map((d) => (
            <option key={d.slug} value={d.slug}>
              {d.name}
            </option>
          ))}
        </select>
      </div>
      <div>
        <Label htmlFor="subject">Subject</Label>
        <Input id="subject" name="subject" maxLength={200} />
      </div>
      <div>
        <Label htmlFor="message">Message</Label>
        <textarea
          id="message"
          name="message"
          required
          maxLength={2000}
          rows={5}
          className="block w-full rounded border border-surface-charcoal/20 bg-surface-ivory px-3 py-2 text-sm"
        />
      </div>
      <input type="hidden" name="website" value="" />
      <Button type="submit" disabled={submitting}>
        {submitting ? "Sending…" : "Send Enquiry"}
      </Button>
      <div aria-live="polite" className="min-h-[1.5rem] text-sm">
        {result.kind === "success" && (
          <div>
            <p className="font-medium text-brand-emerald">
              Enquiry received. Your reference is <strong>{result.reference}</strong>.
              We will get back to you shortly.
            </p>
            <WhatsAppLink location="form_fallback" href={result.followUp} className="mt-3 inline-flex min-h-11 items-center border border-brand-emerald px-4 py-2 font-semibold text-brand-emerald">Follow up on WhatsApp</WhatsAppLink>
          </div>
        )}
        {result.kind === "error" && (
          <div><p className="text-red-600" role="alert">{result.message}</p>
            <div className="mt-2 flex flex-wrap gap-4">
              <CallLink location="form_fallback" className="font-semibold text-brand-emerald underline" href={BUSINESS.phoneUri}>Call {BUSINESS.phoneDisplay}</CallLink>
              <WhatsAppLink location="form_fallback" className="font-semibold text-brand-emerald underline" href={getWhatsAppUri("Hello Costa Rica Breeze, I need help with my website enquiry.")}>WhatsApp the team</WhatsAppLink>
            </div>
          </div>
        )}
      </div>
    </form>
  );
}
