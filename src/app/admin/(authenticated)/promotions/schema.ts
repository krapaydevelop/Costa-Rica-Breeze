import { z } from "zod";

export const schema = z.object({
  title: z.string().min(1),
  description: z.string().optional().nullable(),
  image_url: z.string().optional().nullable(),
  department_id: z.string().uuid().optional().nullable(),
  start_date: z.string(),
  end_date: z.string().optional().nullable(),
  status: z.string().default("active"),
  published: z.preprocess((v) => v === "on" || v === true, z.boolean()).default(false),
});
