import { requireRole } from "@/lib/auth/session";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { EnquiriesTable } from "@/components/admin/enquiries-table";
import { FilterBar } from "@/components/admin/filter-bar";
import { CsvExportButton } from "@/components/admin/csv-export-button";

export const dynamic = "force-dynamic";

export default async function EnquiriesPage() {
  await requireRole(["manager", "super_admin", "department_staff"]);
  const supabase = await createServerSupabaseClient();
  const { data: enquiries } = await supabase
    .from("enquiries")
    .select("*")
    .order("created_at", { ascending: false });

  const { data: departments } = await supabase
    .from("departments")
    .select("id, name")
    .order("name");

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-semibold">Enquiries</h1>
        <CsvExportButton href="/admin/enquiries/export" label="Export CSV" />
      </div>
      <FilterBar statuses={["New", "Open", "Contacted", "Resolved", "Closed"]} departments={departments ?? []} />
      <EnquiriesTable rows={enquiries ?? []} />
      {(!enquiries || enquiries.length === 0) && <p className="text-gray-500 mt-4">No enquiries found.</p>}
    </div>
  );
}

