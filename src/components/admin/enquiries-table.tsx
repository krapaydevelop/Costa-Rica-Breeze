interface Enquiry {
  id: string;
  reference_number: string;
  customer_name: string;
  subject: string | null;
  department_id: string | null;
  status: string;
  created_at: string;
}

const statusColors: Record<string, string> = {
  New: "bg-yellow-100 text-yellow-800",
  Open: "bg-blue-100 text-blue-800",
  Contacted: "bg-indigo-100 text-indigo-800",
  Resolved: "bg-green-100 text-green-800",
  Closed: "bg-gray-100 text-gray-800",
};

export function EnquiriesTable({ rows }: { rows: Enquiry[] }) {
  if (rows.length === 0) return null;
  return (
    <table className="w-full text-sm border-collapse">
      <thead>
        <tr className="border-b text-left">
          <th className="py-2 px-3">Ref</th>
          <th className="py-2 px-3">Customer</th>
          <th className="py-2 px-3">Subject</th>
          <th className="py-2 px-3">Dept</th>
          <th className="py-2 px-3">Status</th>
          <th className="py-2 px-3">Created</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((e) => (
          <tr key={e.id} className="border-b hover:bg-gray-50">
            <td className="py-2 px-3 font-mono text-xs">{e.reference_number}</td>
            <td className="py-2 px-3">{e.customer_name}</td>
            <td className="py-2 px-3">{e.subject ?? "—"}</td>
            <td className="py-2 px-3">{e.department_id ?? "—"}</td>
            <td className="py-2 px-3">
              <span className={`px-2 py-0.5 rounded text-xs ${statusColors[e.status] ?? ""}`}>{e.status}</span>
            </td>
            <td className="py-2 px-3 text-xs text-gray-500">{new Date(e.created_at).toLocaleDateString()}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
