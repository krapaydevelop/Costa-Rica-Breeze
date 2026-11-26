import { getDepartmentBySlug } from "@/lib/departments";
import { DeptHero } from "@/components/departments/dept-hero";
import { EmptyState } from "@/components/departments/empty-state";

export default async function RestaurantPage() {
  const dept = await getDepartmentBySlug("restaurant");
  const name = dept?.name ?? "Restaurant";
  const description = dept?.description ?? "Restaurant and Dining";
  return (
    <main>
      <DeptHero name={name} description={description} department="Restaurant" />
      <div className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="text-2xl font-semibold tracking-tight">Our Menu</h2>
        <EmptyState>
          Our menu is being updated. Please call +256 774 313 967 for today&apos;s
          offerings.
        </EmptyState>
      </div>
    </main>
  );
}
