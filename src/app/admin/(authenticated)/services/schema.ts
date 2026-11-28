import { z } from "zod";

export const schema = z.object({
  department_id: z.string().uuid(),
  category_id: z.string().uuid().optional().nullable(),
  name: z.string().min(1),
  slug: z.string().min(1),
  description: z.string().optional().nullable(),
  price: z.coerce.number().min(0),
  currency: z.string().default("UGX"),
  duration_minutes: z.coerce.number().int().optional().nullable(),
  image_url: z.string().optional().nullable(),
  availability: z.preprocess((v) => v === "on" || v === true, z.boolean()).default(false),
  display_order: z.coerce.number().int().default(0),
  published: z.preprocess((v) => v === "on" || v === true, z.boolean()).default(false),
});
