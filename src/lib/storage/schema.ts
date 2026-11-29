import { z } from "zod";

export const uploadSchema = z.object({
  file: z.instanceof(File).refine((f) => f.size > 0, "File must not be empty"),
  kind: z.enum(["gallery", "event-poster", "menu-item", "service", "private"]),
});

export type UploadInput = z.infer<typeof uploadSchema>;
