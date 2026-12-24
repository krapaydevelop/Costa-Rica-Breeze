export const dynamic = 'force-dynamic';

import { createServerSupabaseClient } from "@/lib/supabase/server";
import Link from "next/link";
import { togglePublished } from "./actions";

export default async function MenusPage() {
  const supabase = await createServerSupabaseClient();
  const { data: items } = await supabase
    .from("menu_items")
    .select("id, name, price, currency, published, updated_at, departments(name)")
    .order("display_order", { ascending: true });

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Menus</h1>
        <Link href="/admin/menus/new" className="rounded bg-brand-emerald px-4 py-2 text-white">New Menu Item</Link>
      </div>
      <table className="mt-6 w-full text-sm">
        <thead>
          <tr className="border-b text-left">
            <th className="py-2">Name</th>
            <th>Department</th>
            <th>Price</th>
            <th>Published</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {(items ?? []).map((it) => (
            <tr key={it.id} className="border-b">
              <td className="py-2">{it.name}</td>
              <td>{(it.departments as { name: string }[] | null)?.[0]?.name}</td>
              <td>{it.price} {it.currency}</td>
              <td>
                <form action={async () => { "use server"; await togglePublished(it.id, !it.published); }}>
                  <button type="submit" className="text-brand-emerald">{it.published ? "Yes" : "No"}</button>
                </form>
              </td>
              <td>
                <Link href={`/admin/menus/${it.id}`} className="text-brand-emerald hover:underline">Edit</Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
