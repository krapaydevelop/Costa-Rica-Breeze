export const dynamic = 'force-dynamic';

import { createServerSupabaseClient } from "@/lib/supabase/server";
import { updateEvent } from "../actions";
import Link from "next/link";

export default async function EditEventPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const supabase = await createServerSupabaseClient();
  const { data: item } = await supabase.from("events").select("*").eq("id", id).single();
  const action = async (formData: FormData) => { "use server"; await updateEvent(id, formData); };
  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-semibold">Edit Event</h1>
      <form action={action} className="mt-6 space-y-4">
        <div><label className="block text-sm font-medium">Title</label><input name="title" defaultValue={item.title} className="mt-1 w-full rounded border px-3 py-2" required /></div>
        <div><label className="block text-sm font-medium">Slug</label><input name="slug" defaultValue={item.slug} className="mt-1 w-full rounded border px-3 py-2" required /></div>
        <div><label className="block text-sm font-medium">Description</label><textarea name="description" defaultValue={item.description ?? ""} className="mt-1 w-full rounded border px-3 py-2" /></div>
        <div><label className="block text-sm font-medium">Poster URL</label><input name="poster_url" defaultValue={item.poster_url ?? ""} className="mt-1 w-full rounded border px-3 py-2" /></div>
        <div><label className="block text-sm font-medium">Category</label><input name="category" defaultValue={item.category ?? ""} className="mt-1 w-full rounded border px-3 py-2" /></div>
        <div><label className="block text-sm font-medium">Venue details</label><textarea name="venue_details" defaultValue={item.venue_details ?? ""} className="mt-1 w-full rounded border px-3 py-2" /></div>
        <div><label className="block text-sm font-medium">Event date</label><input name="event_date" type="date" defaultValue={item.event_date} className="mt-1 w-full rounded border px-3 py-2" required /></div>
        <div><label className="block text-sm font-medium">Start time</label><input name="start_time" type="time" defaultValue={item.start_time ?? ""} className="mt-1 w-full rounded border px-3 py-2" /></div>
        <div><label className="block text-sm font-medium">End time</label><input name="end_time" type="time" defaultValue={item.end_time ?? ""} className="mt-1 w-full rounded border px-3 py-2" /></div>
        <div><label className="block text-sm font-medium">Status</label><select name="event_status" defaultValue={item.event_status} className="mt-1 w-full rounded border px-3 py-2"><option value="draft">Draft</option><option value="published">Published</option><option value="postponed">Postponed</option><option value="cancelled">Cancelled</option><option value="completed">Completed</option></select></div>
        <div><label className="block text-sm font-medium">Ticket info</label><textarea name="ticket_information" defaultValue={item.ticket_information ?? ""} className="mt-1 w-full rounded border px-3 py-2" /></div>
        <div><label className="block text-sm font-medium">Booking contact</label><input name="booking_contact" defaultValue={item.booking_contact ?? ""} className="mt-1 w-full rounded border px-3 py-2" /></div>
        <div><label><input type="checkbox" name="published" defaultChecked={item.published} /> Published</label></div>
        <div className="flex gap-2">
          <button type="submit" className="rounded bg-brand-emerald px-4 py-2 text-white">Save</button>
          <Link href="/admin/events" className="rounded border px-4 py-2">Cancel</Link>
        </div>
      </form>
    </div>
  );
}
