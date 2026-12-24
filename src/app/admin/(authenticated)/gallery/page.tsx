export const dynamic = 'force-dynamic';

import { createServerSupabaseClient } from "@/lib/supabase/server";
import Link from "next/link";
import { deleteGalleryImage } from "./actions";

export default async function GalleryAdminPage() {
  const supabase = await createServerSupabaseClient();
  const { data: items } = await supabase.from("gallery_images").select("id, title, image_url, alt_text, published, display_order, departments(name)").order("display_order", { ascending: true });
  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Gallery</h1>
        <Link href="/admin/gallery/new" className="rounded bg-brand-emerald px-4 py-2 text-white">New Image</Link>
      </div>
      <table className="mt-6 w-full text-sm">
        <thead><tr className="border-b text-left"><th className="py-2">Title</th><th>Department</th><th>Alt text</th><th>Published</th><th></th></tr></thead>
        <tbody>
          {(items ?? []).map((it) => (
            <tr key={it.id} className="border-b">
              <td className="py-2">{it.title ?? "Untitled"}</td>
              <td>{(it.departments as { name: string }[] | null)?.[0]?.name ?? "General"}</td>
              <td>{it.alt_text}</td>
              <td>{it.published ? "Yes" : "No"}</td>
              <td className="flex gap-2">
                <Link href={`/admin/gallery/${it.id}`} className="text-brand-emerald hover:underline">Edit</Link>
                <form action={async () => { "use server"; await deleteGalleryImage(it.id); }}><button type="submit" className="text-red-600">Delete</button></form>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {(items ?? []).length === 0 && <p className="mt-6 text-surface-charcoal/60">No images yet. Click New Image to add one.</p>}
    </div>
  );
}
