import { EmptyState } from "@/components/departments/empty-state";
import { getMenuItems } from "@/lib/content/menu";
import { MenuList } from "@/components/menu/menu-list";

export async function BarEntertainment() {
  const items = (await getMenuItems("bar-nightclub")).slice(0, 3);
  return (
    <section className="bg-surface-charcoal text-surface-ivory">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="text-3xl font-semibold tracking-tight">Bar &amp; Entertainment</h2>
        {items.length === 0 ? (
          <EmptyState>
            <span className="text-surface-ivory/70">
              Bar specials and entertainment updates coming soon. Call {BUSINESS.phoneDisplay}.
            </span>
          </EmptyState>
        ) : (
          <MenuList items={items} category="bar" />
        )}
      </div>
    </section>
  );
}
import { BUSINESS } from "@/lib/site-settings";
