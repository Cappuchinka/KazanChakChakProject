import {z} from "zod";
import {DeliveryFormSchema, DeliverySchema} from "@entities/delivery";

export type Delivery = z.infer<typeof DeliverySchema>;
export type DeliveryForm = z.infer<typeof DeliveryFormSchema>;