export const dynamic = 'force-dynamic';

import { createServerSupabaseClient } from "@/lib/supabase/server";
import { updateGalleryImage } from "../actions";
import Link from "next/link";

export default async function EditGalleryImagePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createServerSupabaseClient();
  const { data: item } = await supabase.from("gallery_images").select("*").eq("id", id).single();
  const { data: departments } = await supabase.from("departments").select("id, name").order("display_order");
  const action = async (formData: FormData) => { "use server"; await updateGalleryImage(id, formData); };
  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-semibold">Edit Gallery Image</h1>
      <form action={action} className="mt-6 space-y-4">
        <div><label className="block text-sm font-medium">Title</label><input name="title" defaultValue={item.title ?? ""} className="mt-1 w-full rounded border px-3 py-2" /></div>
        <div><label className="block text-sm font-medium">Description</label><textarea name="description" defaultValue={item.description ?? ""} className="mt-1 w-full rounded border px-3 py-2" /></div>
        <div><label className="block text-sm font-medium">Image URL</label><input name="image_url" defaultValue={item.image_url} className="mt-1 w-full rounded border px-3 py-2" required /></div>
        <div><label className="block text-sm font-medium">Alt text</label><input name="alt_text" defaultValue={item.alt_text} className="mt-1 w-full rounded border px-3 py-2" required /></div>
        <div><label className="block text-sm font-medium">Department (optional)</label><select name="department_id" defaultValue={item.department_id ?? ""} className="mt-1 w-full rounded border px-3 py-2"><option value="">General venue</option>{departments?.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}</select></div>
        <div><label className="block text-sm font-medium">Display order</label><input name="display_order" type="number" defaultValue={item.display_order} className="mt-1 w-full rounded border px-3 py-2" /></div>
        <div><label><input type="checkbox" name="published" defaultChecked={item.published} /> Published</label></div>
        <div className="flex gap-2">
          <button type="submit" className="rounded bg-brand-emerald px-4 py-2 text-white">Save</button>
          <Link href="/admin/gallery" className="rounded border px-4 py-2">Cancel</Link>
        </div>
      </form>
    </div>
  );
}
