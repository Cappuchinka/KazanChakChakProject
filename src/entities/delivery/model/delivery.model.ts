import { z } from "zod";
import { DeliveryStatus } from "@shared/api";

export const DeliverySchema = z.object({
    id: z.number(),
    deadline_date: z.iso.datetime({ local: true }),
    status: z.enum(['open', 'closed', 'completed']),
    created_at: z.iso.datetime({ local: true }),
    closed_at: z.iso.datetime({ local: true }).nullable(),
});

const deliveryStatusValues = [
    'open',
    'closed',
    'completed',
] as const satisfies readonly DeliveryStatus[];

export const DeliveryFormSchema = z.object({
    id: z.number().optional(),
    deadline_date: z.iso.datetime({ local: true }).default(() => new Date().toISOString().slice(0, 19)).optional(),
    status: z.enum(deliveryStatusValues).optional(),
    created_at: z.iso.datetime({ local: true }).optional(),
    closed_at: z.iso.datetime({ local: true }).optional(),
})