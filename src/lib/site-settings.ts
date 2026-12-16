import { createServerSupabaseClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/env";

export type SiteSettings = {
  display_name: string;
  description: string;
  phone: string;
  whatsapp: string;
  address: string;
  hero_heading: string;
  hero_description: string;
};

const FALLBACK: SiteSettings = {
  display_name: "Costa Rica Breeze Leisure Hub",
  description:
    "Costa Rica Breeze Leisure Hub is a multi-service hospitality and leisure hub in Makerere Kavule, Kampala, Uganda. Its services include dining, bar and nightlife, wellness, personal care, car washing, and event enquiries.",
  phone: "+256 774 313 967",
  whatsapp: "256702422156",
  address:
    "Makerere Kavule, Bombo Road, next to Tosha Petrol Station, Kampala, Uganda",
  hero_heading: "Hospitality, leisure and entertainment.",
  hero_description:
    "Costa Rica Breeze Leisure Hub is a multi-service hospitality and leisure hub in Makerere Kavule, Kampala, Uganda.",
};

export async function getSiteSettings(): Promise<SiteSettings> {
  if (!isSupabaseConfigured()) return FALLBACK;
  try {
    const supabase = createServerSupabaseClient();
    const { data, error } = await supabase
      .from("site_settings_public")
      .select("*")
      .eq("id", 1)
      .maybeSingle();
    if (error || !data) return FALLBACK;
    return {
      display_name: data.display_name ?? FALLBACK.display_name,
      description: data.description ?? FALLBACK.description,
      phone: data.phone ?? FALLBACK.phone,
      whatsapp: data.whatsapp ?? FALLBACK.whatsapp,
      address: data.address ?? FALLBACK.address,
      hero_heading: data.hero_heading ?? FALLBACK.hero_heading,
      hero_description: data.hero_description ?? FALLBACK.hero_description,
    };
  } catch {
    return FALLBACK;
  }
}
