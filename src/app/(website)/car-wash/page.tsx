import { getDepartmentBySlug } from "@/lib/departments";
import { DeptHero } from "@/components/departments/dept-hero";
import { EmptyState } from "@/components/departments/empty-state";
import { getServices, getServicePackages } from "@/lib/content/services";
import { ServiceList, PackageList } from "@/components/services/service-list";

export default async function CarWashPage() {
  const dept = await getDepartmentBySlug("car-wash");
  const name = dept?.name ?? "Car Wash";
  const description = dept?.description ?? "Car Wash";
  const services = await getServices("car-wash");
  const packages = await getServicePackages("car-wash");
  return (
    <main>
      <DeptHero name={name} description={description} department="Car Wash" />
      <div className="mx-auto max-w-6xl space-y-8 px-6 py-16">
        <section>
          <h2 className="text-2xl font-semibold tracking-tight">Services</h2>
          {services.length === 0 ? (
            <EmptyState>
              Car wash services coming soon. Please call +256 774 313 967.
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
