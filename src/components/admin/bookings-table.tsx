interface Booking {
  id: string;
  reference_number: string;
  customer_name: string;
  department_id: string | null;
  booking_type: string | null;
  requested_date: string | null;
  party_size: number | null;
  status: string;
  assigned_to: string | null;
  created_at: string;
}

const statusColors: Record<string, string> = {
  Pending: "bg-yellow-100 text-yellow-800",
  Contacted: "bg-blue-100 text-blue-800",
  Confirmed: "bg-green-100 text-green-800",
  Completed: "bg-gray-100 text-gray-800",
  Cancelled: "bg-red-100 text-red-800",
  Rejected: "bg-red-100 text-red-800",
};

export function BookingsTable({ rows }: { rows: Booking[] }) {
  if (rows.length === 0) return null;
  return (
    <table className="w-full text-sm border-collapse">
      <thead>
        <tr className="border-b text-left">
          <th className="py-2 px-3">Ref</th>
          <th className="py-2 px-3">Customer</th>
          <th className="py-2 px-3">Dept</th>
          <th className="py-2 px-3">Type</th>
          <th className="py-2 px-3">Date</th>
          <th className="py-2 px-3">Party</th>
          <th className="py-2 px-3">Status</th>
          <th className="py-2 px-3">Created</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((b) => (
          <tr key={b.id} className="border-b hover:bg-gray-50">
            <td className="py-2 px-3 font-mono text-xs">
              <a href={`/admin/bookings/${b.id}`} className="text-blue-600 hover:underline">{b.reference_number}</a>
            </td>
            <td className="py-2 px-3">{b.customer_name}</td>
            <td className="py-2 px-3">{b.department_id ?? "—"}</td>
            <td className="py-2 px-3">{b.booking_type ?? "—"}</td>
            <td className="py-2 px-3">{b.requested_date ?? "—"}</td>
            <td className="py-2 px-3">{b.party_size ?? "—"}</td>
            <td className="py-2 px-3">
              <span className={`px-2 py-0.5 rounded text-xs ${statusColors[b.status] ?? ""}`}>{b.status}</span>
            </td>
            <td className="py-2 px-3 text-xs text-gray-500">{new Date(b.created_at).toLocaleDateString()}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
