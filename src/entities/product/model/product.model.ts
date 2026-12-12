import { z } from "zod";

export const ProductSchema = z.object({
    id: z.number(),
    name: z.string(),
    description: z.string().nullable(),
    price: z.number(),
    weight: z.number(),
    image_url: z.string().nullable(),
    is_active: z.boolean(),
    created_at: z.iso.datetime({ local: true }),
    updated_at: z.iso.datetime({ local: true }),
    product_url: z.string().nullable(),
});

export const ProductFormSchema = z.object({
    id: z.number().optional(),
    name: z.string().optional(),
    description: z.string().optional(),
    price: z.number().optional(),
    weight: z.number().optional(),
    image_url: z.string().optional(),
    product_url: z.string().optional(),
});
