import Link from "next/link";
import { requireRole } from "@/lib/auth/session";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

type CrmRecord = {
  id: string;
  reference_number: string;
  customer_name: string;
  phone: string;
  email: string | null;
  status: string;
  created_at: string;
  department_id: string | null;
  kind: "Enquiry" | "Booking";
};

export default async function CrmInboxPage() {
  await requireRole(["manager", "super_admin", "department_staff"]);
  const supabase = await createServerSupabaseClient();
  const [enquiriesResult, bookingsResult] = await Promise.all([
    supabase
      .from("enquiries")
      .select("id, reference_number, customer_name, phone, email, status, created_at, department_id")
      .order("created_at", { ascending: false })
      .limit(100),
    supabase
      .from("bookings")
      .select("id, reference_number, customer_name, phone, email, status, created_at, department_id")
      .order("created_at", { ascending: false })
      .limit(100),
  ]);

  const records: CrmRecord[] = [
    ...(enquiriesResult.data ?? []).map((row) => ({ ...row, kind: "Enquiry" as const })),
    ...(bookingsResult.data ?? []).map((row) => ({ ...row, kind: "Booking" as const })),
  ].sort((a, b) => Date.parse(b.created_at) - Date.parse(a.created_at));

  const unavailableSources = [
    ...(enquiriesResult.error ? ["enquiries"] : []),
    ...(bookingsResult.error ? ["bookings"] : []),
  ];

  return (
    <section className="space-y-5">
      <header>
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-forest/60">Customer relationship management</p>
        <h1 className="mt-2 text-2xl font-semibold text-brand-emerald">CRM inbox</h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-surface-charcoal/70">
          Review recent enquiries and booking requests together. Open a record to update its status, assignment, or internal notes.
        </p>
      </header>

      {unavailableSources.length > 0 && (
        <p className="rounded border border-amber-300 bg-amber-50 p-3 text-sm text-amber-900" role="status">
          Some records could not be loaded ({unavailableSources.join(" and ")}). Please refresh or contact an administrator if this continues.
        </p>
      )}

      {records.length === 0 ? (
        <p className="rounded border border-surface-charcoal/10 bg-white p-6 text-sm text-surface-charcoal/70">
          No booking requests or enquiries are available yet.
        </p>
      ) : (
        <div className="overflow-x-auto rounded border border-surface-charcoal/10 bg-white">
          <table className="w-full min-w-[760px] border-collapse text-left text-sm">
            <thead className="bg-surface-ivory text-xs uppercase tracking-wide text-surface-charcoal/70">
              <tr>
                <th className="px-4 py-3">Reference</th>
                <th className="px-4 py-3">Customer</th>
                <th className="px-4 py-3">Contact</th>
                <th className="px-4 py-3">Type</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Received</th>
              </tr>
            </thead>
            <tbody>
              {records.map((record) => (
                <tr key={`${record.kind}-${record.id}`} className="border-t border-surface-charcoal/10 hover:bg-surface-ivory/60">
                  <td className="px-4 py-3 font-mono text-xs">
                    <Link
                      className="font-semibold text-brand-emerald underline decoration-accent-gold underline-offset-4"
                      href={`/admin/${record.kind === "Booking" ? "bookings" : "enquiries"}/${record.id}`}
                    >
                      {record.reference_number}
                    </Link>
                  </td>
                  <td className="px-4 py-3">{record.customer_name}</td>
                  <td className="px-4 py-3">
                    <a className="block text-brand-emerald" href={`tel:${record.phone}`}>{record.phone}</a>
                    {record.email && <a className="text-xs text-surface-charcoal/70" href={`mailto:${record.email}`}>{record.email}</a>}
                  </td>
                  <td className="px-4 py-3">{record.kind}</td>
                  <td className="px-4 py-3">{record.status}</td>
                  <td className="px-4 py-3 text-xs text-surface-charcoal/70">{new Date(record.created_at).toLocaleDateString("en-UG")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
