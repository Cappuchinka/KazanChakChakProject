import { z } from "zod";

export const ProductCartSchema = z.object({
    id: z.number(),
    name: z.string(),
    price: z.number(),
    quantity: z.number(),
    weight: z.number(),
    image_url: z.string().nullable(),
});