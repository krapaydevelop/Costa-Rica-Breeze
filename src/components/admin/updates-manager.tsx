"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { UPDATE_MEDIA } from "@/lib/updates/media-catalog";

type Row = { id: string; slug: string; title: string; excerpt: string | null; body?: string; cover_image: string | null; category: string; status: string; pinned: boolean; published_at: string | null; expires_at: string | null; updated_at: string };
const categories = ["announcement", "promotion", "event", "menu_update", "service_update", "general"];
const blank = (): Row => ({ id: "", slug: "", title: "", excerpt: "", body: "", cover_image: "", category: "announcement", status: "draft", pinned: false, published_at: null, expires_at: null, updated_at: "" });
const toLocalDateTime = (value: string | null) => {
  if (!value) return "";
  const date = new Date(value);
  date.setMinutes(date.getMinutes() - date.getTimezoneOffset());
  return date.toISOString().slice(0, 16);
};
const fromLocalDateTime = (value: string) => value ? new Date(value).toISOString() : null;

export function UpdatesManager({ canWrite, canDelete }: { canWrite: boolean; canDelete: boolean }) {
  const [rows, setRows] = useState<Row[]>([]);
  const [status, setStatus] = useState("all");
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");
  const [editing, setEditing] = useState<Row | null>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const refresh = useCallback(async () => {
    const params = new URLSearchParams({ status, category, q: query, pageSize: "100" });
    const response = await fetch(`/api/admin/updates?${params}`, { cache: "no-store" });
    const payload = await response.json();
    if (!response.ok) throw new Error(payload.error || "Could not load updates");
    setRows(payload.data);
  }, [status, category, query]);
  useEffect(() => { void refresh().catch((error: unknown) => setMessage(error instanceof Error ? error.message : "Could not load updates")); }, [refresh]);

  async function edit(row: Row) {
    setBusy(true);
    try {
      const response = await fetch(`/api/admin/updates/${row.id}`, { cache: "no-store" });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || "Could not load update");
      setEditing(payload.data);
    } catch (error) { setMessage(error instanceof Error ? error.message : "Could not load update"); }
    finally { setBusy(false); }
  }

  async function save(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!editing) return;
    setBusy(true); setMessage("");
    const payload = { title: editing.title, slug: editing.slug || undefined, excerpt: editing.excerpt || null, body: editing.body, cover_image: editing.cover_image || null, category: editing.category, status: editing.status, pinned: editing.pinned, published_at: editing.published_at, expires_at: editing.expires_at };
    try {
      const response = await fetch(editing.id ? `/api/admin/updates/${editing.id}` : "/api/admin/updates", { method: editing.id ? "PATCH" : "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Could not save update");
      setEditing(null); setMessage(result.auditLogged === false ? "Update saved, but its audit record could not be written." : "Update saved."); await refresh();
    } catch (error) { setMessage(error instanceof Error ? error.message : "Could not save update"); }
    finally { setBusy(false); }
  }

  async function archive(id: string) {
    if (!window.confirm("Archive this update? It will no longer appear publicly.")) return;
    setBusy(true);
    try {
      const response = await fetch(`/api/admin/updates/${id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status: "archived", pinned: false }) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Could not archive update");
      setMessage(result.auditLogged === false ? "Update archived, but its audit record could not be written." : "Update archived."); await refresh();
    } catch (error) { setMessage(error instanceof Error ? error.message : "Could not archive update"); }
    finally { setBusy(false); }
  }

  async function remove(id: string) {
    if (!window.confirm("Permanently delete this update? This cannot be undone.")) return;
    setBusy(true);
    try {
      const response = await fetch(`/api/admin/updates/${id}?hard=1`, { method: "DELETE" });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Could not delete update");
      setMessage(result.auditLogged === false ? "Update deleted, but its audit record could not be written." : "Update deleted."); await refresh();
    } catch (error) { setMessage(error instanceof Error ? error.message : "Could not delete update"); }
    finally { setBusy(false); }
  }

  return <section className="space-y-5">
    <div className="grid gap-3 sm:grid-cols-[1fr_auto_auto_auto] sm:items-end"><label className="text-sm font-medium">Search updates<input value={query} onChange={(event) => setQuery(event.target.value)} className="mt-1 min-h-11 w-full rounded border px-3" placeholder="Search by title" /></label><label className="text-sm font-medium">Status<select value={status} onChange={(event) => setStatus(event.target.value)} className="mt-1 min-h-11 w-full rounded border px-3"><option value="all">All statuses</option>{["draft", "published", "archived"].map((value) => <option key={value}>{value}</option>)}</select></label><label className="text-sm font-medium">Category<select value={category} onChange={(event) => setCategory(event.target.value)} className="mt-1 min-h-11 w-full rounded border px-3"><option value="all">All categories</option>{categories.map((value) => <option key={value} value={value}>{value.replaceAll("_", " ")}</option>)}</select></label>{canWrite && <button onClick={() => setEditing(blank())} className="min-h-11 rounded bg-brand-emerald px-4 py-3 text-sm font-semibold text-white">New update</button>}</div>
    {message && <p role="status" className="rounded border border-brand-forest/20 bg-brand-forest/5 p-3 text-sm">{message}</p>}
    <div className="overflow-x-auto border border-surface-charcoal/10"><table className="w-full min-w-[680px] text-left text-sm"><thead className="bg-brand-forest/5"><tr><th className="p-3">Update</th><th className="p-3">Category</th><th className="p-3">Status</th><th className="p-3">Updated</th><th className="p-3">Actions</th></tr></thead><tbody>{rows.map((row) => <tr key={row.id} className="border-t border-surface-charcoal/10"><td className="p-3"><p className="font-semibold">{row.title}</p><p className="text-xs text-surface-charcoal/60">/{row.slug}</p></td><td className="p-3 capitalize">{row.category.replaceAll("_", " ")}</td><td className="p-3 capitalize">{row.status}</td><td className="p-3">{new Date(row.updated_at).toLocaleDateString("en-UG")}</td><td className="p-3"><div className="flex gap-3">{canWrite && <button disabled={busy} onClick={() => void edit(row)} className="font-semibold text-brand-emerald underline">Edit</button>}{canWrite && row.status !== "archived" && <button disabled={busy} onClick={() => void archive(row.id)} className="font-semibold text-brand-emerald underline">Archive</button>}{canDelete && <button disabled={busy} onClick={() => void remove(row.id)} className="font-semibold text-red-700 underline">Delete</button>}</div></td></tr>)}{rows.length === 0 && <tr><td className="p-6 text-surface-charcoal/60" colSpan={5}>No updates found.</td></tr>}</tbody></table></div>
    {editing && <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 p-3 sm:p-8"><form onSubmit={save} className="mx-auto max-w-3xl space-y-4 bg-white p-5 shadow-xl sm:p-8"><div className="flex items-center justify-between"><h2 className="text-2xl font-semibold text-brand-emerald">{editing.id ? "Edit update" : "New update"}</h2><button type="button" onClick={() => setEditing(null)} className="rounded border px-3 py-2">Close</button></div>
      <label className="block text-sm font-medium">Title<input required minLength={3} maxLength={160} value={editing.title} onChange={(event) => setEditing({ ...editing, title: event.target.value })} className="mt-1 min-h-11 w-full rounded border px-3" /></label>
      <label className="block text-sm font-medium">URL slug (optional)<input value={editing.slug} onChange={(event) => setEditing({ ...editing, slug: event.target.value })} className="mt-1 min-h-11 w-full rounded border px-3" placeholder="Generated from title when blank" /></label>
      <label className="block text-sm font-medium">Short description<textarea maxLength={300} value={editing.excerpt || ""} onChange={(event) => setEditing({ ...editing, excerpt: event.target.value })} className="mt-1 w-full rounded border p-3" rows={2} /></label>
      <label className="block text-sm font-medium">Article text<textarea required minLength={10} value={editing.body || ""} onChange={(event) => setEditing({ ...editing, body: event.target.value })} className="mt-1 w-full rounded border p-3" rows={8} /></label>
      <div className="grid gap-4 sm:grid-cols-2"><label className="text-sm font-medium">Category<select value={editing.category} onChange={(event) => setEditing({ ...editing, category: event.target.value })} className="mt-1 min-h-11 w-full rounded border px-3">{categories.map((value) => <option key={value} value={value}>{value.replaceAll("_", " ")}</option>)}</select></label><label className="text-sm font-medium">Publication status<select value={editing.status} onChange={(event) => setEditing({ ...editing, status: event.target.value })} className="mt-1 min-h-11 w-full rounded border px-3">{["draft", "published", "archived"].map((value) => <option key={value}>{value}</option>)}</select></label></div>
      <div className="grid gap-4 sm:grid-cols-2"><label className="text-sm font-medium">Publish at (leave blank to publish now)<input type="datetime-local" value={toLocalDateTime(editing.published_at)} onChange={(event) => setEditing({ ...editing, published_at: fromLocalDateTime(event.target.value) })} className="mt-1 min-h-11 w-full rounded border px-3" /></label><label className="text-sm font-medium">Expire at (optional)<input type="datetime-local" value={toLocalDateTime(editing.expires_at)} onChange={(event) => setEditing({ ...editing, expires_at: fromLocalDateTime(event.target.value) })} className="mt-1 min-h-11 w-full rounded border px-3" /></label></div>
      <label className="block text-sm font-medium">Cover poster / image<select value={editing.cover_image || ""} onChange={(event) => setEditing({ ...editing, cover_image: event.target.value })} className="mt-1 min-h-11 w-full rounded border px-3"><option value="">No cover</option>{UPDATE_MEDIA.map((item) => <option key={item.src} value={item.src}>{item.title}</option>)}</select></label>
      {editing.cover_image && <div className="relative h-52 w-full bg-brand-forest/5"><Image src={editing.cover_image} alt="Selected update cover preview" fill unoptimized className="object-contain" /></div>}
      <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={editing.pinned} onChange={(event) => setEditing({ ...editing, pinned: event.target.checked })} />Pin this update first</label>
      <div className="flex justify-end gap-3"><button type="button" onClick={() => setEditing(null)} className="rounded border px-4 py-3">Cancel</button><button disabled={busy} className="rounded bg-brand-emerald px-5 py-3 font-semibold text-white">{busy ? "Saving…" : "Save update"}</button></div>
    </form></div>}
  </section>;
}
