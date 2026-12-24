import Link from "next/link";
import { notFound } from "next/navigation";
import { requireRole } from "@/lib/auth/session";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { BookingDetailHeader } from "@/components/admin/booking-detail-header";
import { StatusChanger } from "@/components/admin/status-changer";
import { AssigneeSelect } from "@/components/admin/assignee-select";
import { NotesLog } from "@/components/admin/notes-log";
import { BookingTimeline } from "@/components/admin/booking-timeline";

export const dynamic = "force-dynamic";

export default async function BookingDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await requireRole(["manager", "super_admin", "department_staff"]);
  const supabase = await createServerSupabaseClient();
  const { data: booking, error } = await supabase
    .from("bookings")
    .select("*")
    .eq("id", id)
    .single();

  if (error || !booking) notFound();

  const { data: staffList } = await supabase
    .from("profiles")
    .select("id, full_name")
    .in("role", ["super_admin", "manager", "department_staff"]);

  const staff = (staffList ?? []).map((s: { id: string; full_name: string | null }) => ({
    id: s.id,
    name: s.full_name ?? s.id,
  }));

  const notes = Array.isArray(booking.internal_notes) ? booking.internal_notes : [];

  const timelineEntries = notes.map((n: { created_at: string; user_name: string; note: string }) => ({
    type: "note" as const,
    at: n.created_at,
    actor: n.user_name,
    text: `Note: ${n.note}`,
  }));

  return (
    <div className="p-6 max-w-3xl">
      <Link href="/admin/bookings" className="text-sm text-blue-600 hover:underline">
        &larr; All bookings
      </Link>

      <BookingDetailHeader
        reference={booking.reference_number}
        customer={booking.customer_name}
        status={booking.status}
        department={booking.department_id}
      />

      <dl className="grid grid-cols-2 gap-3 mb-6">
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

      <div className="mb-4">
        <h3 className="text-sm font-medium mb-1">Status</h3>
        <StatusChanger bookingId={booking.id} currentStatus={booking.status} />
      </div>

      <div className="mb-4">
        <h3 className="text-sm font-medium mb-1">Assignee</h3>
        <AssigneeSelect bookingId={booking.id} assignedTo={booking.assigned_to} staffList={staff} />
      </div>

      <div className="mb-4">
        <NotesLog bookingId={booking.id} notes={notes} />
      </div>

      <div className="mb-4">
        <h3 className="text-sm font-medium mb-1">Timeline</h3>
        <BookingTimeline entries={timelineEntries} />
      </div>
    </div>
  );
}
