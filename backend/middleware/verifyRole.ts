import { Request, Response, NextFunction } from "express";

export const verifyRole = (requiredRole: "admin" | "buyer" | "seller") => {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res
        .status(401)
        .json({ error: "Unauthorized! user context missing." });
    }

    if (req.user.role !== requiredRole) {
      return res.status(403).json({
        error:
          "Access Denied. You do not have permission to perform this action.",
      });
    }

    next();
  };
};
