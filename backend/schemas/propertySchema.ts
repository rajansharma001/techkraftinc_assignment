import { z } from "zod";

export const PropertySchema = z.object({
  title: z.string().min(3),
  address: z.string().min(3),
  price: z.number().default(0),
});

export type PropertyTypes = z.infer<typeof PropertySchema>;
