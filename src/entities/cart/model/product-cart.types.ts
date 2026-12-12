import { z } from "zod";
import { ProductCartSchema } from "@entities/cart";

export type ProductCart = z.infer<typeof ProductCartSchema>;