import { BUSINESS } from "@/lib/site-settings";
import { EmptyState } from "@/components/departments/empty-state";
import { getMenuItems } from "@/lib/content/menu";
import { MenuList } from "@/components/menu/menu-list";

export async function RestaurantHighlights() {
  const items = (await getMenuItems("restaurant")).slice(0, 3);
  return (
    <section className="bg-surface-ivory">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="text-3xl font-semibold tracking-tight">Restaurant Highlights</h2>
        {items.length === 0 ? (
          <EmptyState>
            Signature dishes will appear here soon. Call {BUSINESS.phoneDisplay} to ask about
            today&apos;s specials.
          </EmptyState>
        ) : (
          <MenuList items={items} category="restaurant" />
        )}
      </div>
    </section>
  );
}
