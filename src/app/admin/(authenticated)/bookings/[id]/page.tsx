import Link from "next/link";
import { notFound } from "next/navigation";
import { requireRole } from "@/lib/auth/session";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { saveBookingNotes, markBookingSeen } from "../actions";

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

      <form action={markBookingSeen} className="mb-4">
        <input type="hidden" name="id" value={booking.id} />
        {!booking.seen && (
          <button type="submit" className="px-3 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
            Mark as seen
          </button>
        )}
      </form>

      <form action={saveBookingNotes} className="space-y-2">
        <input type="hidden" name="id" value={booking.id} />
        <label className="block text-sm font-medium">Internal notes (not visible to customer)</label>
        <textarea
          name="internal_notes"
          defaultValue={booking.internal_notes ?? ""}
          rows={5}
          className="w-full border rounded p-2"
        />
        <button type="submit" className="px-3 py-2 bg-gray-900 text-white rounded hover:bg-gray-800">
          Save notes
        </button>
      </form>
    </div>
  );
}
