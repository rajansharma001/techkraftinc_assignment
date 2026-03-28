import { Request, Response } from "express";
import jwt, { JwtPayload } from "jsonwebtoken";
import { User } from "../../model/user.model";

interface MyPayload extends jwt.JwtPayload {
  _id: string;
}

export const sessionController = async (req: Request, res: Response) => {
  try {
    const token = req.cookies.TOKEN;

    if (!token) return res.status(404).json({ error: "Token not found." });

    const secret = process.env.SECRET;

    if (!secret) {
      throw new Error("TOKEN_SECRET is not defined in environment variables");
    }
    const decoded = jwt.verify(token, secret) as MyPayload;

    const userId = decoded.id;
    const getUser = await User.findOne({ _id: userId }).select("-password");
    if (!getUser) {
      return res.status(404).json({ error: "User not found." });
    }

    return res.status(200).json({ user: getUser });
  } catch (err) {
    return res.status(500).json({ error: "Invalid or expired token" });
  }
};
