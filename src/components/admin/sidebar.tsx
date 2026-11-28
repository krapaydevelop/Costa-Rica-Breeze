import Link from "next/link";
import { currentRole } from "@/lib/auth/session";

const allLinks = [
  { href: "/admin/dashboard", label: "Overview" },
  { href: "/admin/menus", label: "Menus" },
  { href: "/admin/services", label: "Services" },
  { href: "/admin/service-packages", label: "Service packages" },
  { href: "/admin/events", label: "Events" },
  { href: "/admin/faqs", label: "FAQs" },
  { href: "/admin/gallery", label: "Gallery" },
  { href: "/admin/promotions", label: "Promotions" },
  { href: "/admin/settings", label: "Site settings" },
  { href: "/admin/users", label: "Users" },
  { href: "/admin/reports", label: "Reports" },
  { href: "/admin/bookings", label: "Bookings" },
  { href: "/admin/enquiries", label: "Enquiries" },
];

const deptStaffLinks = new Set([
  "/admin/dashboard",
  "/admin/menus",
  "/admin/services",
  "/admin/service-packages",
  "/admin/events",
  "/admin/faqs",
  "/admin/gallery",
  "/admin/promotions",
]);

export async function Sidebar() {
  const role = await currentRole();
  const links = role === "department_staff"
    ? allLinks.filter((l) => deptStaffLinks.has(l.href))
    : allLinks;

  return (
    <aside className="w-56 border-r bg-surface-charcoal p-4 text-surface-ivory">
      <nav className="space-y-1">
        {links.map((l) => (
          <Link key={l.href} href={l.href} className="block rounded px-3 py-2 text-sm hover:bg-surface-charcoal/80">
            {l.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
