import { getDepartmentBySlug } from "@/lib/departments";
import { DeptHero } from "@/components/departments/dept-hero";
import { EmptyState } from "@/components/departments/empty-state";
import { getUpcomingEvents, getPastEvents } from "@/lib/content/events";
import { EventGrid } from "@/components/events/event-grid";
import { getActivePromotions } from "@/lib/content/promotions";
import { PromotionList } from "@/components/promotions/promotion-list";

export default async function EventsPage() {
  const dept = await getDepartmentBySlug("events");
  const name = dept?.name ?? "Events";
  const description = dept?.description ?? "Events and Celebrations";
  const upcoming = await getUpcomingEvents();
  const past = await getPastEvents();
  const promotions = await getActivePromotions();
  return (
    <main>
      <DeptHero name={name} description={description} department="Events" />
      <div className="mx-auto max-w-6xl space-y-8 px-6 py-16">
        <section>
          <h2 className="text-2xl font-semibold tracking-tight">Upcoming Events</h2>
          {upcoming.length === 0 ? (
            <EmptyState>
              No events currently scheduled. Call +256 774 313 967 to ask about upcoming
              nights.
            </EmptyState>
          ) : (
            <EventGrid items={upcoming} />
          )}
        </section>
        <section>
          <h2 className="text-2xl font-semibold tracking-tight">Private Events</h2>
          <EmptyState>
            Planning a private celebration? Call +256 774 313 967 or WhatsApp us.
          </EmptyState>
        </section>
        {past.length > 0 && (
          <section>
            <h2 className="text-2xl font-semibold tracking-tight">Past Events</h2>
            <EventGrid items={past} />
          </section>
        )}
        {promotions.length > 0 && (
          <section>
            <h2 className="text-2xl font-semibold tracking-tight">Promotions</h2>
            <PromotionList items={promotions} />
          </section>
        )}
      </div>
    </main>
  );
}

