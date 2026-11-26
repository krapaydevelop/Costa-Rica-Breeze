import { getDepartmentBySlug } from "@/lib/departments";
import { DeptHero } from "@/components/departments/dept-hero";
import { EmptyState } from "@/components/departments/empty-state";

export default async function SalonBarbershopPage() {
  const dept = await getDepartmentBySlug("salon-barbershop");
  const name = dept?.name ?? "Salon & Barbershop";
  const description = dept?.description ?? "Salon and Barbershop";
  return (
    <main>
      <DeptHero name={name} description={description} department="Salon & Barbershop" />
      <div className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="text-2xl font-semibold tracking-tight">Services</h2>
        <EmptyState>
          Services and prices are being finalised. Please call +256 774 313 967.
        </EmptyState>
      </div>
    </main>
  );
}
