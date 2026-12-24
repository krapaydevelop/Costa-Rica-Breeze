import { EmptyState } from "@/components/departments/empty-state";
import { getUpcomingEvents } from "@/lib/content/events";
import { EventGrid } from "@/components/events/event-grid";
import { BUSINESS } from "@/lib/site-settings";

export async function UpcomingEvents() {
  const items = (await getUpcomingEvents()).slice(0, 3);
  return (
    <section className="bg-surface-charcoal text-surface-ivory">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="text-3xl font-semibold tracking-tight">Upcoming Events</h2>
        {items.length === 0 ? (
          <EmptyState>
            <span className="text-surface-ivory/70">
              No events currently scheduled. Call {BUSINESS.phoneDisplay}.
            </span>
          </EmptyState>
        ) : (
          <EventGrid items={items} />
        )}
      </div>
    </section>
  );
}
