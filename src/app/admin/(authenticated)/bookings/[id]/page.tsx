import Link from "next/link";
import { notFound } from "next/navigation";
import { requireRole } from "@/lib/auth/session";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { markBookingSeen, addBookingNote } from "../actions";

export const dynamic = "force-dynamic";

export default async function BookingDetailPage({ params }: { params: { id: string } }) {
  await requireRole(["manager", "super_admin"]);
  const supabase = createServerSupabaseClient();
  const { data: booking, error } = await supabase
    .from("bookings")
    .select("*")
    .eq("id", params.id)
    .single();

  if (error || !booking) notFound();

  const markSeen = markBookingSeen.bind(null, booking.id);

  return (
    <div className="p-6 max-w-3xl">
      <Link href="/admin/bookings" className="text-sm text-blue-600 hover:underline">
        ← All bookings
      </Link>
      <h1 className="text-2xl font-semibold mt-2 mb-4">
        Booking <span className="font-mono text-base text-gray-600">{booking.reference_number}</span>
      </h1>

      <dl className="grid grid-cols-2 gap-3 mb-6">
        <div><dt className="text-xs text-gray-500">Name</dt><dd>{booking.customer_name}</dd></div>
        <div><dt className="text-xs text-gray-500">Phone</dt>
          <dd><a href={`tel:${booking.phone}`} className="text-blue-600">{booking.phone}</a></dd></div>
        <div><dt className="text-xs text-gray-500">Email</dt><dd>{booking.email ?? "—"}</dd></div>
        <div><dt className="text-xs text-gray-500">Date</dt><dd>{booking.requested_date ?? "—"}</dd></div>
        <div><dt className="text-xs text-gray-500">Party size</dt><dd>{booking.party_size ?? "—"}</dd></div>
        <div><dt className="text-xs text-gray-500">Received</dt>
          <dd>{new Date(booking.created_at).toLocaleString("en-UG")}</dd></div>
        <div className="col-span-2"><dt className="text-xs text-gray-500">Message</dt>
          <dd className="whitespace-pre-wrap">{booking.customer_message ?? "—"}</dd></div>
      </dl>

      <form action={markSeen} className="mb-4">
        {!booking.seen && (
          <button type="submit" className="px-3 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
            Mark as seen
          </button>
        )}
      </form>

      <form action={addBookingNote} className="space-y-2">
        <input type="hidden" name="id" value={booking.id} />
        <label className="block text-sm font-medium">Add internal note</label>
        <textarea
          name="note"
          rows={3}
          className="w-full border rounded p-2"
          required
        />
        <button type="submit" className="px-3 py-2 bg-gray-900 text-white rounded hover:bg-gray-800">
          Add note
        </button>
      </form>

      {Array.isArray(booking.internal_notes) && booking.internal_notes.length > 0 && (
        <div className="mt-6">
          <h2 className="text-lg font-semibold mb-2">Notes</h2>
          <ul className="space-y-3">
            {booking.internal_notes.map((n: { id: string; user_name: string; created_at: string; note: string }) => (
              <li key={n.id} className="border rounded p-3">
                <div className="text-xs text-gray-500 mb-1">
                  {n.user_name} — {new Date(n.created_at).toLocaleString("en-UG")}
                </div>
                <div className="whitespace-pre-wrap">{n.note}</div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
