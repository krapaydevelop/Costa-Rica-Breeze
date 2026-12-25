import { UpdatesManager } from "@/components/admin/updates-manager";
import { currentRole } from "@/lib/auth/session";

export const dynamic = "force-dynamic";

export default async function AdminUpdatesPage() {
  const role = await currentRole();
  return <div className="space-y-6"><header><p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-forest">Content</p><h1 className="mt-2 text-3xl font-semibold text-brand-emerald">Updates &amp; announcements</h1><p className="mt-2 max-w-3xl text-sm leading-6 text-surface-charcoal/70">Draft, schedule, publish and archive notices for the public Updates page. Publishing can queue an administrator WhatsApp notification when the provider is configured.</p></header><UpdatesManager canWrite={role === "super_admin" || role === "manager"} canDelete={role === "super_admin"} /></div>;
}
