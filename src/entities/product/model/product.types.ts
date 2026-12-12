import { z } from "zod";
import {
    ProductSchema,
    ProductFormSchema,
} from "@entities/product";

export type Product = z.infer<typeof ProductSchema>;
export type ProductForm = z.infer<typeof ProductFormSchema>;