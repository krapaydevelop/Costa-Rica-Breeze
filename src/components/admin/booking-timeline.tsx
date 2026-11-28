interface TimelineEntry {
  type: "note" | "status" | "assignment";
  at: string;
  actor: string;
  text: string;
}

export function BookingTimeline({ entries }: { entries: TimelineEntry[] }) {
  if (entries.length === 0) return <p className="text-sm text-gray-500">No activity yet.</p>;
  const sorted = [...entries].sort((a, b) => (a.at > b.at ? -1 : 1));
  return (
    <ul className="space-y-3">
      {sorted.map((e, i) => (
        <li key={i} className="border-l-2 border-gray-200 pl-3">
          <div className="text-xs text-gray-500">{new Date(e.at).toLocaleString()} — {e.actor}</div>
          <div className="text-sm">{e.text}</div>
        </li>
      ))}
    </ul>
  );
}
