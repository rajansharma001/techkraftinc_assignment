"use client";
import { useEffect } from "react";
import { useAuth } from "./useAuth";
import { useNavigate } from "react-router-dom";

type Role = "admin" | "buyer" | "seller";

export const useProtectedRoute = (
  redirectIfLoggedIn: boolean = false,
  accessRoles: Role[] = [],
) => {
  const navigate = useNavigate();

  const { user, isLoading } = useAuth();

  useEffect(() => {
    if (isLoading) return;

    if (redirectIfLoggedIn && user) {
      if (user.role === "admin") navigate("/admin/dashboard");
      else if (user.role === "buyer") navigate("/buyer/dashboard");
      else if (user.role === "seller") navigate("/seller/dashboard");
    }
    // Protect dashboard pages
    if (!user) {
      navigate("/login");
    }

    // Role base access
    if (accessRoles.length > 0 && !accessRoles.includes(user?.role)) {
      navigate("/unauthorized");
    }
  }, [user, isLoading, redirectIfLoggedIn, navigate, accessRoles]);
};
