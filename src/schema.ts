import { z } from "zod";

export const EventSchema = z.object({
    path: z.string().min(1).max(2048),
    referrer: z.string().max(2048).nullable().optional(),
    timestamp: z.number().int().positive(),
});

export type Event = z.infer<typeof EventSchema>;