export const dynamic = 'force-dynamic';

import { createServerSupabaseClient } from "@/lib/supabase/server";
import Link from "next/link";
import { currentRole } from "@/lib/auth/session";
import { PipelineDashboard } from "@/components/admin/pipeline-dashboard";

export default async function DashboardPage() {
  const supabase = await createServerSupabaseClient();
  const { count: bookings } = await supabase.from("bookings").select("*", { count: "exact", head: true }).eq("status", "Pending");
  const { count: enquiries } = await supabase.from("enquiries").select("*", { count: "exact", head: true }).eq("status", "New");
  const { count: menuItems } = await supabase.from("menu_items").select("*", { count: "exact", head: true }).eq("published", true);
  const role = await currentRole();

  const cards = [
    { label: "Pending bookings", value: bookings ?? 0, href: "/admin/bookings" },
    { label: "New enquiries", value: enquiries ?? 0, href: "/admin/enquiries" },
    { label: "Published menu items", value: menuItems ?? 0, href: "/admin/menus" },
  ];

  return (
    <div className="space-y-8">
      <div className="grid gap-4 sm:grid-cols-3">
      {cards.map((c) => (
        <Link key={c.label} href={c.href} className="rounded border p-6 hover:shadow">
          <div className="text-sm text-surface-charcoal/70">{c.label}</div>
          <div className="mt-2 text-3xl font-semibold">{c.value}</div>
        </Link>
      ))}
      </div>
      <PipelineDashboard canWrite={role === "super_admin" || role === "manager"} />
    </div>
  );
}
