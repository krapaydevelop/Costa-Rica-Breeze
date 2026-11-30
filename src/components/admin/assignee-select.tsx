import { assignBooking } from "@/app/admin/(authenticated)/bookings/actions";

export function AssigneeSelect({
  bookingId,
  assignedTo,
  staffList,
}: {
  bookingId: string;
  assignedTo: string | null;
  staffList: { id: string; name: string }[];
}) {
  return (
    <form action={assignBooking} className="flex gap-2 items-center">
      <input type="hidden" name="id" value={bookingId} />
      <select name="assigned_to" defaultValue={assignedTo ?? ""} className="border rounded px-2 py-1 text-sm">
        <option value="">Unassigned</option>
        {staffList.map((s) => (
          <option key={s.id} value={s.id}>{s.name}</option>
        ))}
      </select>
      <button type="submit" className="px-3 py-1 bg-gray-700 text-white rounded text-sm">Assign</button>
    </form>
  );
}
