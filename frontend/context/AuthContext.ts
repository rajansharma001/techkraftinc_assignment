"use client";
import { createContext } from "react";

type Role = "admin" | "buyer" | "seller";
type UserType = {
  fullName: string;
  email: string;
  role: Role;
};
type AuthContextType = {
  user: UserType;
  fetchUser: () => Promise<void>;
  isLoading: boolean;
  logoutUser: () => Promise<void>;
};
export const AuthContext = createContext<AuthContextType | undefined>(
  undefined,
);
