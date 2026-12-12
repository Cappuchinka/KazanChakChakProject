import { z } from 'zod';
import { OfferSchema } from "@entities/offer";

export type Offer = z.infer<typeof OfferSchema>;
