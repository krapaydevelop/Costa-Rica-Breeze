export function FilterBar({
  statuses,
  departments,
}: {
  statuses: string[];
  departments: { id: string; name: string }[];
}) {
  return (
    <form method="GET" className="flex gap-2 flex-wrap mb-4">
      <input name="search" placeholder="Search..." className="border rounded px-2 py-1 text-sm" />
      <select name="status" className="border rounded px-2 py-1 text-sm">
        <option value="">All statuses</option>
        {statuses.map((s) => (
          <option key={s} value={s}>{s}</option>
        ))}
      </select>
      <select name="department" className="border rounded px-2 py-1 text-sm">
        <option value="">All departments</option>
        {departments.map((d) => (
          <option key={d.id} value={d.id}>{d.name}</option>
        ))}
      </select>
      <button type="submit" className="px-3 py-1 bg-gray-200 rounded text-sm">Filter</button>
    </form>
  );
}
