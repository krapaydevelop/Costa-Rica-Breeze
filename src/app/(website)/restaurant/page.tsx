import { getDepartmentBySlug } from "@/lib/departments";
import { DeptHero } from "@/components/departments/dept-hero";
import { EmptyState } from "@/components/departments/empty-state";
import { getMenuItems } from "@/lib/content/menu";
import { MenuList } from "@/components/menu/menu-list";

export default async function RestaurantPage() {
  const dept = await getDepartmentBySlug("restaurant");
  const name = dept?.name ?? "Restaurant";
  const description = dept?.description ?? "Restaurant and Dining";
  const items = await getMenuItems("restaurant");
  return (
    <main>
      <DeptHero name={name} description={description} department="Restaurant" />
      <div className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="text-2xl font-semibold tracking-tight">Our Menu</h2>
        {items.length === 0 ? (
          <EmptyState>
            Our menu is being updated. Please call +256 774 313 967 for today&apos;s
            offerings.
          </EmptyState>
        ) : (
          <MenuList items={items} />
        )}
      </div>
    </main>
  );
}
