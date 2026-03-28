import { z } from "zod";

export const favouriteSchema = z.object({
  userId: z.string(),
  propertyId: z.string(),
});

export type favouriteSchemaType = z.infer<typeof favouriteSchema>;
