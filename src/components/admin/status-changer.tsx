"use client";

import { BOOKING_TRANSITIONS } from "@/lib/booking-status";
import { updateBookingStatus } from "@/app/admin/(authenticated)/bookings/actions";

export function StatusChanger({
  bookingId,
  currentStatus,
}: {
  bookingId: string;
  currentStatus: string;
}) {
  const transitions = BOOKING_TRANSITIONS[currentStatus as keyof typeof BOOKING_TRANSITIONS] ?? [];
  if (transitions.length === 0) {
    return <p className="text-sm text-gray-500 italic">This booking is in a terminal state ({currentStatus}).</p>;
  }
  return (
    <form action={updateBookingStatus} className="flex gap-2 items-center">
      <input type="hidden" name="id" value={bookingId} />
      <select name="status" className="border rounded px-2 py-1 text-sm">
        {transitions.map((s) => (
          <option key={s} value={s}>{s}</option>
        ))}
      </select>
      <button type="submit" className="px-3 py-1 bg-blue-600 text-white rounded text-sm">Update</button>
    </form>
  );
}
