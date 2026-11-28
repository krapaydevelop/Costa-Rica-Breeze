import { z } from "zod";

export const schema = z.object({
  title: z.string().optional().nullable(),
  description: z.string().optional().nullable(),
  image_url: z.string().min(1),
  alt_text: z.string().min(1),
  department_id: z.string().uuid().optional().nullable(),
  display_order: z.coerce.number().int().default(0),
  published: z.preprocess((v) => v === "on" || v === true, z.boolean()).default(false),
});
