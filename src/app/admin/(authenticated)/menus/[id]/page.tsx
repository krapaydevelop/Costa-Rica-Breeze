export const dynamic = 'force-dynamic';

import { createServerSupabaseClient } from "@/lib/supabase/server";
import { updateMenuItem } from "../actions";
import Link from "next/link";

export default async function EditMenuItemPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const supabase = await createServerSupabaseClient();
  const { data: item } = await supabase.from("menu_items").select("*").eq("id", id).single();
  const { data: departments } = await supabase.from("departments").select("id, name").order("display_order");
  const { data: categories } = await supabase.from("menu_categories").select("id, name, department_id").order("display_order");

  const action = async (formData: FormData) => {
    "use server";
    await updateMenuItem(id, formData);
  };

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-semibold">Edit Menu Item</h1>
      <form action={action} className="mt-6 space-y-4">
        <div>
          <label className="block text-sm font-medium">Department</label>
          <select name="department_id" defaultValue={item.department_id} className="mt-1 w-full rounded border px-3 py-2" required>
            {departments?.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium">Category</label>
          <select name="category_id" defaultValue={item.category_id ?? ""} className="mt-1 w-full rounded border px-3 py-2">
            <option value="">—</option>
            {categories?.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>
        <div><label className="block text-sm font-medium">Name</label><input name="name" defaultValue={item.name} className="mt-1 w-full rounded border px-3 py-2" required /></div>
        <div><label className="block text-sm font-medium">Slug</label><input name="slug" defaultValue={item.slug} className="mt-1 w-full rounded border px-3 py-2" required /></div>
        <div><label className="block text-sm font-medium">Description</label><textarea name="description" defaultValue={item.description ?? ""} className="mt-1 w-full rounded border px-3 py-2" /></div>
        <div><label className="block text-sm font-medium">Price</label><input name="price" type="number" step="0.01" defaultValue={item.price} className="mt-1 w-full rounded border px-3 py-2" required /></div>
        <div><label className="block text-sm font-medium">Currency</label><input name="currency" defaultValue={item.currency} className="mt-1 w-full rounded border px-3 py-2" /></div>
        <div><label className="block text-sm font-medium">Display order</label><input name="display_order" type="number" defaultValue={item.display_order} className="mt-1 w-full rounded border px-3 py-2" /></div>
        <div className="flex gap-4">
          <label><input type="checkbox" name="availability" defaultChecked={item.availability} /> Available</label>
          <label><input type="checkbox" name="featured" defaultChecked={item.featured} /> Featured</label>
          <label><input type="checkbox" name="published" defaultChecked={item.published} /> Published</label>
        </div>
        <div className="flex gap-2">
          <button type="submit" className="rounded bg-brand-emerald px-4 py-2 text-white">Save</button>
          <Link href="/admin/menus" className="rounded border px-4 py-2">Cancel</Link>
        </div>
      </form>
    </div>
  );
}
