import { z } from "zod";

export const OfferSchema = z.object({
    customer_name: z.string(),
    phone: z.string(),
    email: z.string(),
});
