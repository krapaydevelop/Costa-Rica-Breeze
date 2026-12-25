"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";

type Status = "all" | "new" | "contacted" | "confirmed" | "completed" | "cancelled";
type Row = {
  id: string;
  record_type: "booking" | "enquiry";
  name: string;
  phone: string;
  email: string | null;
  service: string;
  preferred_date: string | null;
  preferred_time: string | null;
  party_size: string | null;
  message: string | null;
  status: Exclude<Status, "all">;
  created_at: string;
  whatsapp_customer_link: string;
};

const statuses: Status[] = ["all", "new", "contacted", "confirmed", "completed", "cancelled"];
const pageSize = 25;

export function PipelineDashboard({ canWrite }: { canWrite: boolean }) {
  const [status, setStatus] = useState<Status>("all");
  const [service, setService] = useState("");
  const [q, setQ] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [page, setPage] = useState(1);
  const [rows, setRows] = useState<Row[]>([]);
  const [total, setTotal] = useState(0);
  const [summary, setSummary] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selected, setSelected] = useState<Row | null>(null);

  const queryString = useMemo(() => {
    const query = new URLSearchParams({ status, page: String(page), pageSize: String(pageSize) });
    if (service) query.set("service", service);
    if (q.trim()) query.set("q", q.trim());
    if (from) query.set("from", from);
    if (to) query.set("to", to);
    return query.toString();
  }, [status, service, q, from, to, page]);

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch(`/api/admin/pipeline?${queryString}`, { cache: "no-store" });
      const body = await response.json();
      if (!response.ok) throw new Error(body.error ?? "Pipeline data could not be loaded.");
      setRows(body.data ?? []);
      setTotal(body.pagination?.total ?? 0);
      setSummary(body.summary ?? {});
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Pipeline data could not be loaded.");
    } finally {
      setLoading(false);
    }
  }, [queryString]);

  useEffect(() => { void load(); }, [load]);

  async function changeStatus(row: Row, next: Exclude<Status, "all">) {
    setError("");
    try {
      const response = await fetch("/api/admin/pipeline", {
        method: "PATCH",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ record_type: row.record_type, id: row.id, status: next }),
      });
      const body = await response.json();
      if (!response.ok) throw new Error(body.error ?? "Status update failed.");
      await load();
      if (selected?.id === row.id) setSelected({ ...selected, status: next });
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Status update failed.");
    }
  }

  const exportUrl = `/api/admin/pipeline?${queryString}&format=csv`;
  return (
    <section className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-forest/60">Bookings and enquiries</p>
          <h2 className="mt-1 text-2xl font-semibold text-brand-emerald">Operations pipeline</h2>
        </div>
        <a href={exportUrl} className="rounded border border-brand-emerald px-4 py-2 text-sm font-semibold text-brand-emerald hover:bg-brand-emerald hover:text-white">Export CSV</a>
      </header>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
        {statuses.slice(1).map((item) => (
          <button key={item} type="button" onClick={() => { setStatus(item); setPage(1); }} className={`rounded border p-4 text-left ${status === item ? "border-brand-emerald bg-brand-emerald text-white" : "border-surface-charcoal/10 bg-white"}`}>
            <span className="block text-xs uppercase tracking-wide opacity-70">{item}</span>
            <span className="mt-1 block text-2xl font-semibold">{summary[item] ?? 0}</span>
          </button>
        ))}
      </div>

      <div className="grid gap-3 rounded border border-surface-charcoal/10 bg-white p-4 sm:grid-cols-2 lg:grid-cols-5">
        <label className="text-xs font-medium">Status<select value={status} onChange={(event) => { setStatus(event.target.value as Status); setPage(1); }} className="mt-1 block w-full rounded border px-3 py-2 text-sm">{statuses.map((item) => <option key={item}>{item}</option>)}</select></label>
        <label className="text-xs font-medium">Service<input value={service} onChange={(event) => { setService(event.target.value); setPage(1); }} className="mt-1 block w-full rounded border px-3 py-2 text-sm" placeholder="Any service" /></label>
        <label className="text-xs font-medium sm:col-span-2">Search<input value={q} onChange={(event) => { setQ(event.target.value); setPage(1); }} className="mt-1 block w-full rounded border px-3 py-2 text-sm" placeholder="Name, phone or service" /></label>
        <div className="grid grid-cols-2 gap-2"><label className="text-xs font-medium">From<input type="date" value={from} onChange={(event) => { setFrom(event.target.value); setPage(1); }} className="mt-1 block w-full rounded border px-2 py-2 text-sm" /></label><label className="text-xs font-medium">To<input type="date" value={to} onChange={(event) => { setTo(event.target.value); setPage(1); }} className="mt-1 block w-full rounded border px-2 py-2 text-sm" /></label></div>
      </div>

      {error && <p className="rounded border border-red-200 bg-red-50 p-3 text-sm text-red-800" role="alert">{error}</p>}
      <div className="overflow-x-auto rounded border border-surface-charcoal/10 bg-white">
        <table className="w-full min-w-[850px] border-collapse text-left text-sm">
          <thead className="bg-surface-ivory text-xs uppercase tracking-wide text-surface-charcoal/70"><tr><th className="p-3">Received</th><th className="p-3">Customer</th><th className="p-3">Service</th><th className="p-3">Status</th><th className="p-3">Contact</th><th className="p-3">Details</th></tr></thead>
          <tbody>
            {loading && <tr><td className="p-5 text-surface-charcoal/60" colSpan={6}>Loading requests…</td></tr>}
            {!loading && rows.length === 0 && <tr><td className="p-5 text-surface-charcoal/60" colSpan={6}>No requests match these filters.</td></tr>}
            {!loading && rows.map((row) => (
              <tr key={`${row.record_type}-${row.id}`} className="border-t border-surface-charcoal/10 align-top">
                <td className="p-3">{new Date(row.created_at).toLocaleDateString("en-UG")}<span className="mt-1 block text-xs text-surface-charcoal/60">{row.record_type}</span></td>
                <td className="p-3"><strong>{row.name}</strong><span className="mt-1 block text-xs">{row.phone}</span></td>
                <td className="p-3">{row.service}</td>
                <td className="p-3">{canWrite ? <select aria-label={`Status for ${row.name}`} value={row.status} onChange={(event) => void changeStatus(row, event.target.value as Exclude<Status, "all">)} className="rounded border px-2 py-1">{(row.record_type === "booking" ? ["new", "contacted", "confirmed", "completed", "cancelled"] : ["new", "contacted", "completed", "cancelled"]).map((item) => <option key={item}>{item}</option>)}</select> : row.status}</td>
                <td className="p-3"><a className="text-brand-emerald underline" href={row.whatsapp_customer_link} target="_blank" rel="noopener noreferrer">WhatsApp</a></td>
                <td className="p-3"><button type="button" onClick={() => setSelected(row)} className="rounded border px-3 py-1">View</button><Link className="ml-2 text-brand-emerald underline" href={`/admin/${row.record_type === "booking" ? "bookings" : "enquiries"}/${row.id}`}>Open</Link></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex items-center justify-between text-sm"><span>{total} result{total === 1 ? "" : "s"}</span><div className="flex gap-2"><button type="button" disabled={page <= 1 || loading} onClick={() => setPage((value) => value - 1)} className="rounded border px-3 py-1 disabled:opacity-40">Previous</button><span className="px-2 py-1">Page {page}</span><button type="button" disabled={page * pageSize >= total || loading} onClick={() => setPage((value) => value + 1)} className="rounded border px-3 py-1 disabled:opacity-40">Next</button></div></div>

      {selected && <div className="fixed inset-0 z-50 bg-black/40" role="presentation" onClick={() => setSelected(null)}><aside className="absolute inset-y-0 right-0 w-full max-w-lg overflow-y-auto bg-white p-6 shadow-xl" role="dialog" aria-modal="true" aria-labelledby="pipeline-detail-title" onClick={(event) => event.stopPropagation()}><div className="flex items-center justify-between"><h3 id="pipeline-detail-title" className="text-xl font-semibold">{selected.name}</h3><button type="button" onClick={() => setSelected(null)} className="rounded border px-3 py-1">Close</button></div><dl className="mt-5 space-y-3 text-sm"><div><dt className="font-semibold">Phone</dt><dd><a href={`tel:${selected.phone}`}>{selected.phone}</a></dd></div>{selected.email && <div><dt className="font-semibold">Email</dt><dd>{selected.email}</dd></div>}<div><dt className="font-semibold">Service</dt><dd>{selected.service}</dd></div><div><dt className="font-semibold">Preferred date and time</dt><dd>{[selected.preferred_date, selected.preferred_time].filter(Boolean).join(" · ") || "Not specified"}</dd></div>{selected.party_size && <div><dt className="font-semibold">Party size</dt><dd>{selected.party_size}</dd></div>}<div><dt className="font-semibold">Message</dt><dd className="whitespace-pre-wrap">{selected.message || "No message"}</dd></div></dl></aside></div>}
    </section>
  );
}
