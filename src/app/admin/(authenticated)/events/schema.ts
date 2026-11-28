import { z } from "zod";

export const schema = z.object({
  title: z.string().min(1),
  slug: z.string().min(1),
  description: z.string().optional().nullable(),
  poster_url: z.string().optional().nullable(),
  category: z.string().optional().nullable(),
  venue_details: z.string().optional().nullable(),
  event_date: z.string(),
  start_time: z.string().optional().nullable(),
  end_time: z.string().optional().nullable(),
  event_status: z.string().default("draft"),
  ticket_information: z.string().optional().nullable(),
  booking_contact: z.string().optional().nullable(),
  published: z.preprocess((v) => v === "on" || v === true, z.boolean()).default(false),
});
