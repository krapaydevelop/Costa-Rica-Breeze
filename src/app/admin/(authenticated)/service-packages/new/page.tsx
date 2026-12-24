export const dynamic = 'force-dynamic';

import { createServerSupabaseClient } from "@/lib/supabase/server";
import { createServicePackage } from "../actions";
import Link from "next/link";

export default async function NewServicePackagePage() {
  const supabase = await createServerSupabaseClient();
  const { data: departments } = await supabase.from("departments").select("id, name").order("display_order");
  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-semibold">New Service Package</h1>
      <form action={createServicePackage} className="mt-6 space-y-4">
        <div><label className="block text-sm font-medium">Department</label><select name="department_id" className="mt-1 w-full rounded border px-3 py-2" required>{departments?.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}</select></div>
        <div><label className="block text-sm font-medium">Name</label><input name="name" className="mt-1 w-full rounded border px-3 py-2" required /></div>
        <div><label className="block text-sm font-medium">Description</label><textarea name="description" className="mt-1 w-full rounded border px-3 py-2" /></div>
        <div><label className="block text-sm font-medium">Price</label><input name="price" type="number" step="0.01" className="mt-1 w-full rounded border px-3 py-2" required /></div>
        <div><label className="block text-sm font-medium">Duration (min)</label><input name="duration_minutes" type="number" className="mt-1 w-full rounded border px-3 py-2" /></div>
        <div><label className="block text-sm font-medium">Image URL</label><input name="image_url" className="mt-1 w-full rounded border px-3 py-2" /></div>
        <div className="flex gap-4">
          <label><input type="checkbox" name="available" defaultChecked /> Available</label>
          <label><input type="checkbox" name="published" /> Published</label>
        </div>
        <div className="flex gap-2">
          <button type="submit" className="rounded bg-brand-emerald px-4 py-2 text-white">Create</button>
          <Link href="/admin/service-packages" className="rounded border px-4 py-2">Cancel</Link>
        </div>
      </form>
    </div>
  );
}
