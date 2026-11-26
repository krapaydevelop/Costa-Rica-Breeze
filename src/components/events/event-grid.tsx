import type { EventRow } from "@/lib/content/events";

export function EventGrid({ items }: { items: EventRow[] }) {
  if (items.length === 0) return null;
  return (
    <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((e) => (
        <li key={e.id} className="rounded border border-surface-charcoal/10 p-4">
          <h3 className="font-semibold">{e.title}</h3>
          <p className="mt-1 text-sm text-surface-charcoal/70">{e.event_date}</p>
          {e.description && (
            <p className="mt-2 text-sm text-surface-charcoal/70">{e.description}</p>
          )}
        </li>
      ))}
    </ul>
  );
}
