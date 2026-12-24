export const dynamic = 'force-dynamic';

import { createServerSupabaseClient } from "@/lib/supabase/server";
import Link from "next/link";
import { deleteEvent } from "./actions";

export default async function EventsAdminPage() {
  const supabase = await createServerSupabaseClient();
  const { data: items } = await supabase.from("events").select("id, title, event_date, event_status, published").order("event_date", { ascending: false });
  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Events</h1>
        <Link href="/admin/events/new" className="rounded bg-brand-emerald px-4 py-2 text-white">New Event</Link>
      </div>
      <table className="mt-6 w-full text-sm">
        <thead><tr className="border-b text-left"><th className="py-2">Title</th><th>Date</th><th>Status</th><th>Published</th><th></th></tr></thead>
        <tbody>
          {(items ?? []).map((it) => (
            <tr key={it.id} className="border-b">
              <td className="py-2">{it.title}</td>
              <td>{it.event_date}</td>
              <td>{it.event_status}</td>
              <td>{it.published ? "Yes" : "No"}</td>
              <td className="flex gap-2">
                <Link href={`/admin/events/${it.id}`} className="text-brand-emerald hover:underline">Edit</Link>
                <form action={async () => { "use server"; await deleteEvent(it.id); }}><button type="submit" className="text-red-600">Delete</button></form>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {(items ?? []).length === 0 && <p className="mt-6 text-surface-charcoal/60">No events yet. Click New Event to add one.</p>}
    </div>
  );
}
