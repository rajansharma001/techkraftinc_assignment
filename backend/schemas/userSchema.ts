import { z } from "zod";

export const userLoginSchema = z.object({
  email: z.string().email("Invalid email address format."),
  password: z.string().min(6, "Password must be at least 6 characters."),
});

export const userSchema = z.object({
  fullName: z.string().min(3, "Fullname must be at least 3 characters."),
  email: z.string().email("Invalid email address format."),
  password: z.string().min(6, "Password must be at least 6 characters."),
  role: z.enum(["admin", "buyer", "seller"]).default("buyer"),
});

export type userSchemaTypes = z.infer<typeof userSchema>;
export type UserLoginTypes = z.infer<typeof userLoginSchema>;

export enum userRole {
  "admin" = "admin",
  "buyer" = "buyer",
  "seller" = "seller",
}
