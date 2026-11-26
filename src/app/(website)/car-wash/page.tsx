import { getDepartmentBySlug } from "@/lib/departments";
import { DeptHero } from "@/components/departments/dept-hero";
import { EmptyState } from "@/components/departments/empty-state";

export default async function CarWashPage() {
  const dept = await getDepartmentBySlug("car-wash");
  const name = dept?.name ?? "Car Wash";
  const description = dept?.description ?? "Car Wash";
  return (
    <main>
      <DeptHero name={name} description={description} department="Car Wash" />
      <div className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="text-2xl font-semibold tracking-tight">Wash Packages</h2>
        <EmptyState>
          Wash packages and prices are being finalised. Please call +256 774 313 967.
        </EmptyState>
      </div>
    </main>
  );
}
