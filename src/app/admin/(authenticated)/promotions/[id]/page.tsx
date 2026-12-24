export const dynamic = 'force-dynamic';

import { createServerSupabaseClient } from "@/lib/supabase/server";
import { updatePromotion } from "../actions";
import Link from "next/link";

export default async function EditPromotionPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const supabase = await createServerSupabaseClient();
  const { data: item } = await supabase.from("promotions").select("*").eq("id", id).single();
  const { data: departments } = await supabase.from("departments").select("id, name").order("display_order");
  const action = async (formData: FormData) => { "use server"; await updatePromotion(id, formData); };
  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-semibold">Edit Promotion</h1>
      <form action={action} className="mt-6 space-y-4">
        <div><label className="block text-sm font-medium">Title</label><input name="title" defaultValue={item.title} className="mt-1 w-full rounded border px-3 py-2" required /></div>
        <div><label className="block text-sm font-medium">Description</label><textarea name="description" defaultValue={item.description ?? ""} className="mt-1 w-full rounded border px-3 py-2" /></div>
        <div><label className="block text-sm font-medium">Image URL</label><input name="image_url" defaultValue={item.image_url ?? ""} className="mt-1 w-full rounded border px-3 py-2" /></div>
        <div><label className="block text-sm font-medium">Department (optional)</label><select name="department_id" defaultValue={item.department_id ?? ""} className="mt-1 w-full rounded border px-3 py-2"><option value="">All</option>{departments?.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}</select></div>
        <div><label className="block text-sm font-medium">Start date</label><input name="start_date" type="date" defaultValue={item.start_date} className="mt-1 w-full rounded border px-3 py-2" required /></div>
        <div><label className="block text-sm font-medium">End date (optional)</label><input name="end_date" type="date" defaultValue={item.end_date ?? ""} className="mt-1 w-full rounded border px-3 py-2" /></div>
        <div><label className="block text-sm font-medium">Status</label><input name="status" defaultValue={item.status} className="mt-1 w-full rounded border px-3 py-2" /></div>
        <div><label><input type="checkbox" name="published" defaultChecked={item.published} /> Published</label></div>
        <div className="flex gap-2">
          <button type="submit" className="rounded bg-brand-emerald px-4 py-2 text-white">Save</button>
          <Link href="/admin/promotions" className="rounded border px-4 py-2">Cancel</Link>
        </div>
      </form>
    </div>
  );
}
