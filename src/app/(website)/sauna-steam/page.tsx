import { getDepartmentBySlug } from "@/lib/departments";
import { DeptHero } from "@/components/departments/dept-hero";
import { EmptyState } from "@/components/departments/empty-state";

export default async function SaunaSteamPage() {
  const dept = await getDepartmentBySlug("sauna-steam");
  const name = dept?.name ?? "Sauna & Steam";
  const description = dept?.description ?? "Sauna and Steam";
  return (
    <main>
      <DeptHero name={name} description={description} department="Sauna & Steam" />
      <div className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="text-2xl font-semibold tracking-tight">Services &amp; Packages</h2>
        <EmptyState>
          Services and prices are being finalised. Please call +256 774 313 967.
        </EmptyState>
      </div>
    </main>
  );
}
