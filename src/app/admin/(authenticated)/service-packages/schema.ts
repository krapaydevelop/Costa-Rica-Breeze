import { z } from "zod";

export const schema = z.object({
  department_id: z.string().uuid(),
  name: z.string().min(1),
  description: z.string().optional().nullable(),
  price: z.coerce.number().min(0),
  currency: z.string().default("UGX"),
  duration_minutes: z.coerce.number().int().optional().nullable(),
  image_url: z.string().optional().nullable(),
  available: z.preprocess((v) => v === "on" || v === true, z.boolean()).default(false),
  published: z.preprocess((v) => v === "on" || v === true, z.boolean()).default(false),
});
