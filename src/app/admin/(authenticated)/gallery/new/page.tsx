export const dynamic = 'force-dynamic';

import { createServerSupabaseClient } from "@/lib/supabase/server";
import { createGalleryImage } from "../actions";
import Link from "next/link";

export default async function NewGalleryImagePage() {
  const supabase = await createServerSupabaseClient();
  const { data: departments } = await supabase.from("departments").select("id, name").order("display_order");
  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-semibold">New Gallery Image</h1>
      <form action={createGalleryImage} className="mt-6 space-y-4">
        <div><label className="block text-sm font-medium">Title</label><input name="title" className="mt-1 w-full rounded border px-3 py-2" /></div>
        <div><label className="block text-sm font-medium">Description</label><textarea name="description" className="mt-1 w-full rounded border px-3 py-2" /></div>
        <div><label className="block text-sm font-medium">Image URL</label><input name="image_url" className="mt-1 w-full rounded border px-3 py-2" required /></div>
        <div><label className="block text-sm font-medium">Alt text</label><input name="alt_text" className="mt-1 w-full rounded border px-3 py-2" required /></div>
        <div><label className="block text-sm font-medium">Department (optional)</label><select name="department_id" className="mt-1 w-full rounded border px-3 py-2"><option value="">General venue</option>{departments?.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}</select></div>
        <div><label className="block text-sm font-medium">Display order</label><input name="display_order" type="number" defaultValue="0" className="mt-1 w-full rounded border px-3 py-2" /></div>
        <div><label><input type="checkbox" name="published" /> Published</label></div>
        <div className="flex gap-2">
          <button type="submit" className="rounded bg-brand-emerald px-4 py-2 text-white">Create</button>
          <Link href="/admin/gallery" className="rounded border px-4 py-2">Cancel</Link>
        </div>
      </form>
    </div>
  );
}
