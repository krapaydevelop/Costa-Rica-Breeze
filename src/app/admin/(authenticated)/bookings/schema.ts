import { z } from "zod";

export const statusChangeSchema = z.object({
  id: z.string().uuid(),
  status: z.enum(["Pending", "Contacted", "Confirmed", "Completed", "Cancelled", "Rejected"]),
  reason: z.string().max(500).nullable().optional(),
});

export const noteSchema = z.object({
  id: z.string().uuid(),
  note: z.string().min(1).max(2000),
});

export const assignSchema = z.object({
  id: z.string().uuid(),
  assigned_to: z.string().uuid().nullable().optional(),
});
