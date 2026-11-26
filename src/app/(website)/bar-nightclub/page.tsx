import { getDepartmentBySlug } from "@/lib/departments";
import { DeptHero } from "@/components/departments/dept-hero";
import { EmptyState } from "@/components/departments/empty-state";
import { getMenuItems } from "@/lib/content/menu";
import { MenuList } from "@/components/menu/menu-list";

export default async function BarNightclubPage() {
  const dept = await getDepartmentBySlug("bar-nightclub");
  const name = dept?.name ?? "Bar & Nightclub";
  const description = dept?.description ?? "Bar and Nightclub";
  const items = await getMenuItems("bar-nightclub");
  return (
    <main>
      <DeptHero name={name} description={description} department="Bar & Nightclub" />
      <div className="mx-auto max-w-6xl space-y-8 px-6 py-16">
        <section>
          <h2 className="text-2xl font-semibold tracking-tight">Drinks</h2>
          {items.length === 0 ? (
            <EmptyState>
              Our drinks menu is being updated. Please call +256 774 313 967.
            </EmptyState>
          ) : (
            <MenuList items={items} />
          )}
        </section>
        <section>
          <h2 className="text-2xl font-semibold tracking-tight">Upcoming Nights</h2>
          <EmptyState>
            No nights currently scheduled. Call +256 774 313 967 to ask what&apos;s on.
          </EmptyState>
        </section>
      </div>
    </main>
  );
}
