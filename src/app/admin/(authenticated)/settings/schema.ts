import { z } from "zod";

export const schema = z.object({
  display_name: z.string().optional().nullable(),
  description: z.string().optional().nullable(),
  phone: z.string().optional().nullable(),
  whatsapp: z.string().optional().nullable(),
  address: z.string().optional().nullable(),
  maps_url: z.string().optional().nullable(),
  hero_heading: z.string().optional().nullable(),
  hero_description: z.string().optional().nullable(),
  logo_url: z.string().optional().nullable(),
  favicon_url: z.string().optional().nullable(),
});
