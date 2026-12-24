import { requireRole } from "@/lib/auth/session";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { BookingsTable } from "@/components/admin/bookings-table";
import { FilterBar } from "@/components/admin/filter-bar";
import { CsvExportButton } from "@/components/admin/csv-export-button";

export const dynamic = "force-dynamic";

export default async function BookingsPage() {
  await requireRole(["manager", "super_admin", "department_staff"]);
  const supabase = await createServerSupabaseClient();
  const { data: bookings } = await supabase
    .from("bookings")
    .select("*")
    .order("created_at", { ascending: false });

  const { data: departments } = await supabase
    .from("departments")
    .select("id, name")
    .order("name");

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-semibold">Bookings</h1>
        <CsvExportButton href="/admin/bookings/export" label="Export CSV" />
      </div>
      <FilterBar statuses={["Pending", "Contacted", "Confirmed", "Completed", "Cancelled", "Rejected"]} departments={departments ?? []} />
      <BookingsTable rows={bookings ?? []} />
      {(!bookings || bookings.length === 0) && <p className="text-gray-500 mt-4">No bookings found.</p>}
    </div>
  );
}


