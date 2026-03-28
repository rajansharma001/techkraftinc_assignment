import { Request, Response, NextFunction } from "express";
import jwt, { JwtPayload } from "jsonwebtoken";
import { AuthUser } from "../@types/express";

export const verifyToken = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    // get token
    const token = req.cookies.TOKEN;
    if (!token) {
      return res
        .status(401)
        .json({ error: "Unauthorized! Please login to perform this task." });
    }

    // get secret key and verify it existance
    const secret = process.env.SECRET;
    if (!secret) {
      console.log("JWT_TOKEN_SECRET missing from environment variable.");
      return res.status(500).json({ error: "Internal server error." });
    }

    // verify token with secret key
    const decode = jwt.verify(token, secret) as AuthUser;

    req.user = decode;

    // if verification successful, proceed to next function
    next();
  } catch (error) {
    console.log("TOKEN VERIFICATION ERROR!", error);
    return res
      .status(403)
      .json({ error: "Token is invalid or expired. Please log in again." });
  }
};
