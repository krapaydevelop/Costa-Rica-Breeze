import { getDepartmentBySlug } from "@/lib/departments";
import { DeptHero } from "@/components/departments/dept-hero";
import { EmptyState } from "@/components/departments/empty-state";
import { getServices, getServicePackages } from "@/lib/content/services";
import { ServiceList, PackageList } from "@/components/services/service-list";

export default async function SalonBarbershopPage() {
  const dept = await getDepartmentBySlug("salon-barbershop");
  const name = dept?.name ?? "Salon & Barbershop";
  const description = dept?.description ?? "Salon & Barbershop";
  const services = await getServices("salon-barbershop");
  const packages = await getServicePackages("salon-barbershop");
  return (
    <main>
      <DeptHero name={name} description={description} department="Salon & Barbershop" />
      <div className="mx-auto max-w-6xl space-y-8 px-6 py-16">
        <section>
          <h2 className="text-2xl font-semibold tracking-tight">Services</h2>
          {services.length === 0 ? (
            <EmptyState>
              Salon services coming soon. Please call +256 774 313 967.
            </EmptyState>
          ) : (
            <ServiceList items={services} />
          )}
        </section>
        {packages.length > 0 && (
          <section>
            <h2 className="text-2xl font-semibold tracking-tight">Packages</h2>
            <PackageList items={packages} />
          </section>
        )}
      </div>
    </main>
  );
}
