export const dynamic = 'force-dynamic';

import { createServerSupabaseClient } from "@/lib/supabase/server";
import Link from "next/link";
import { deleteFaq } from "./actions";

export default async function FaqsPage() {
  const supabase = await createServerSupabaseClient();
  const { data: items } = await supabase.from("faqs").select("id, question, display_order, published, departments(name)").order("display_order", { ascending: true });
  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">FAQs</h1>
        <Link href="/admin/faqs/new" className="rounded bg-brand-emerald px-4 py-2 text-white">New FAQ</Link>
      </div>
      <table className="mt-6 w-full text-sm">
        <thead><tr className="border-b text-left"><th className="py-2">Question</th><th>Department</th><th>Order</th><th>Published</th><th></th></tr></thead>
        <tbody>
          {(items ?? []).map((it) => (
            <tr key={it.id} className="border-b">
              <td className="py-2">{it.question}</td>
              <td>{(it.departments as { name: string }[] | null)?.[0]?.name ?? "Site-wide"}</td>
              <td>{it.display_order}</td>
              <td>{it.published ? "Yes" : "No"}</td>
              <td className="flex gap-2">
                <Link href={`/admin/faqs/${it.id}`} className="text-brand-emerald hover:underline">Edit</Link>
                <form action={async () => { "use server"; await deleteFaq(it.id); }}><button type="submit" className="text-red-600">Delete</button></form>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {(items ?? []).length === 0 && <p className="mt-6 text-surface-charcoal/60">No FAQs yet. Click New FAQ to add one.</p>}
    </div>
  );
}
