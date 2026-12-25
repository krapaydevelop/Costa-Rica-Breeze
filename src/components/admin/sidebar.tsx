import Link from "next/link";
import { currentRole } from "@/lib/auth/session";
import { getUnseenCounts } from "@/lib/notifications";

const allLinks = [
  { href: "/admin/dashboard", label: "Overview" },
  { href: "/admin/crm", label: "CRM inbox" },
  { href: "/admin/menus", label: "Menus" },
  { href: "/admin/services", label: "Services" },
  { href: "/admin/service-packages", label: "Service packages" },
  { href: "/admin/events", label: "Events" },
  { href: "/admin/faqs", label: "FAQs" },
  { href: "/admin/gallery", label: "Gallery" },
  { href: "/admin/promotions", label: "Promotions" },
  { href: "/admin/updates", label: "Updates" },
  { href: "/admin/settings", label: "Site settings" },
  { href: "/admin/users", label: "Users" },
  { href: "/admin/reports", label: "Reports" },
  { href: "/admin/bookings", label: "Bookings" },
  { href: "/admin/enquiries", label: "Enquiries" },
];

const deptStaffLinks = new Set([
  "/admin/dashboard",
  "/admin/crm",
  "/admin/menus",
  "/admin/services",
  "/admin/service-packages",
  "/admin/events",
  "/admin/faqs",
  "/admin/gallery",
  "/admin/promotions",
  "/admin/updates",
]);

export async function Sidebar() {
  const role = await currentRole();
  const links = role === "department_staff"
    ? allLinks.filter((l) => deptStaffLinks.has(l.href))
    : allLinks;

  let unseenBookings = 0;
  let unseenEnquiries = 0;
  if (role !== "department_staff") {
    const counts = await getUnseenCounts();
    unseenBookings = counts.unseenBookings;
    unseenEnquiries = counts.unseenEnquiries;
  }

  return (
    <aside className="w-56 border-r bg-surface-charcoal p-4 text-surface-ivory">
      <nav className="space-y-1">
        {links.map((l) => {
          const badge =
            l.href === "/admin/bookings" ? unseenBookings :
            l.href === "/admin/enquiries" ? unseenEnquiries : 0;
          return (
            <Link key={l.href} href={l.href} className="flex items-center justify-between rounded px-3 py-2 text-sm hover:bg-surface-charcoal/80">
              <span>{l.label}</span>
              {badge > 0 && (
                <span className="ml-2 bg-red-500 text-white text-xs rounded-full px-2 py-0.5">{badge}</span>
              )}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
