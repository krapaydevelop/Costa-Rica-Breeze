"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { BUSINESS, getWhatsAppUri } from "@/lib/site-settings";

type Result =
  | { kind: "idle" }
  | { kind: "success"; reference: string; duplicate: boolean }
  | { kind: "error"; message: string };

export function BookingForm() {
  const [result, setResult] = useState<Result>({ kind: "idle" });
  const [submitting, setSubmitting] = useState(false);

  async function onSubmit(formEvent: React.FormEvent<HTMLFormElement>) {
    formEvent.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setResult({ kind: "idle" });
    const form = new FormData(formEvent.currentTarget);
    const payload = {
      customer_name: String(form.get("customer_name") ?? "").trim(),
      phone: String(form.get("phone") ?? "").trim(),
      requested_date: String(form.get("requested_date") ?? "") || undefined,
      requested_time: String(form.get("requested_time") ?? "") || undefined,
      party_size: String(form.get("party_size") ?? "") || undefined,
      customer_message:
        String(form.get("customer_message") ?? "") || undefined,
      website: String(form.get("website") ?? ""),
    };
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (res.status === 201 || (res.status === 409 && data.reference)) {
        setResult({
          kind: "success",
          reference: data.reference ?? "—",
          duplicate: res.status === 409,
        });
      } else if (res.status === 503) {
        setResult({
          kind: "error",
          message:
            data.error ??
            `Booking system not yet configured. Please call ${BUSINESS.phoneDisplay}.`,
        });
      } else {
        setResult({
          kind: "error",
          message:
            data.error ?? "Unable to submit your request. Please try again.",
        });
      }
    } catch {
      setResult({
        kind: "error",
        message: `Network error. Please call ${BUSINESS.phoneDisplay}.`,
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="mt-8 space-y-4">
      <div>
        <Label htmlFor="customer_name">Your name</Label>
        <Input
          id="customer_name"
          name="customer_name"
          required
          minLength={2}
          maxLength={100}
        />
      </div>
      <div>
        <Label htmlFor="phone">Phone number</Label>
        <Input
          id="phone"
          name="phone"
          type="tel"
          required
          minLength={7}
          maxLength={20}
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="requested_date">Preferred date</Label>
          <Input id="requested_date" name="requested_date" type="date" />
        </div>
        <div>
          <Label htmlFor="requested_time">Preferred time</Label>
          <Input id="requested_time" name="requested_time" type="time" />
        </div>
      </div>
      <div>
        <Label htmlFor="party_size">Party size</Label>
        <Input
          id="party_size"
          name="party_size"
          type="number"
          min={1}
          max={500}
        />
      </div>
      <div>
        <Label htmlFor="customer_message">Message</Label>
        <textarea
          id="customer_message"
          name="customer_message"
          maxLength={1000}
          rows={4}
          className="block w-full rounded border border-surface-charcoal/20 bg-surface-ivory px-3 py-2 text-sm"
        />
      </div>

      <div aria-hidden="true" className="absolute left-[-9999px]">
        <label htmlFor="website">Website (leave blank)</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <Button type="submit" disabled={submitting}>
        {submitting ? "Sending…" : "Send Request"}
      </Button>

      <div aria-live="polite" className="min-h-[1.5rem] text-sm">
        {result.kind === "success" && (
          <div>
            <p className="font-medium text-brand-emerald">
              {result.duplicate
                ? "You already submitted this request recently."
                : "Request received."}
            </p>
            <p>
              Your reference is <strong>{result.reference}</strong>. Our team
              will review your request and contact you. Your booking is not confirmed until the team replies.
            </p>
          </div>
        )}
        {result.kind === "error" && (
          <div><p className="text-red-600" role="alert">{result.message}</p>
            <div className="mt-2 flex flex-wrap gap-4">
              <a className="font-semibold text-brand-emerald underline" href={BUSINESS.phoneUri}>Call {BUSINESS.phoneDisplay}</a>
              <a className="font-semibold text-brand-emerald underline" href={getWhatsAppUri("Hello Costa Rica Breeze, I need help with a booking request.")} target="_blank" rel="noopener noreferrer">WhatsApp the team</a>
            </div>
          </div>
        )}
      </div>
    </form>
  );
}
