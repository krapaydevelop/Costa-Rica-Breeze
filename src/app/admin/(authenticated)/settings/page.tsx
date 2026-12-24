export const dynamic = 'force-dynamic';

import { createServerSupabaseClient } from "@/lib/supabase/server";
import { updateSiteSettings } from "./actions";

export default async function SettingsPage() {
  const supabase = await createServerSupabaseClient();
  const { data: s } = await supabase.from("site_settings_public").select("*").eq("id", 1).single();
  const action = async (formData: FormData) => { "use server"; await updateSiteSettings(formData); };
  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-semibold">Site Settings</h1>
      <form action={action} className="mt-6 space-y-4">
        <div><label className="block text-sm font-medium">Display name</label><input name="display_name" defaultValue={s?.display_name ?? ""} className="mt-1 w-full rounded border px-3 py-2" /></div>
        <div><label className="block text-sm font-medium">Description</label><textarea name="description" defaultValue={s?.description ?? ""} className="mt-1 w-full rounded border px-3 py-2" /></div>
        <div><label className="block text-sm font-medium">Phone</label><input name="phone" defaultValue={s?.phone ?? ""} className="mt-1 w-full rounded border px-3 py-2" /></div>
        <div><label className="block text-sm font-medium">WhatsApp</label><input name="whatsapp" defaultValue={s?.whatsapp ?? ""} className="mt-1 w-full rounded border px-3 py-2" /></div>
        <div><label className="block text-sm font-medium">Address</label><input name="address" defaultValue={s?.address ?? ""} className="mt-1 w-full rounded border px-3 py-2" /></div>
        <div><label className="block text-sm font-medium">Maps URL</label><input name="maps_url" defaultValue={s?.maps_url ?? ""} className="mt-1 w-full rounded border px-3 py-2" /></div>
        <div><label className="block text-sm font-medium">Hero heading</label><input name="hero_heading" defaultValue={s?.hero_heading ?? ""} className="mt-1 w-full rounded border px-3 py-2" /></div>
        <div><label className="block text-sm font-medium">Hero description</label><textarea name="hero_description" defaultValue={s?.hero_description ?? ""} className="mt-1 w-full rounded border px-3 py-2" /></div>
        <div><label className="block text-sm font-medium">Logo URL</label><input name="logo_url" defaultValue={s?.logo_url ?? ""} className="mt-1 w-full rounded border px-3 py-2" /></div>
        <div><label className="block text-sm font-medium">Favicon URL</label><input name="favicon_url" defaultValue={s?.favicon_url ?? ""} className="mt-1 w-full rounded border px-3 py-2" /></div>
        <button type="submit" className="rounded bg-brand-emerald px-4 py-2 text-white">Save</button>
      </form>
    </div>
  );
}
