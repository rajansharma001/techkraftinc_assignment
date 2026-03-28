import { Request, Response } from "express";
import { userLoginSchema, userSchemaTypes } from "../../schemas/userSchema";
import { User } from "../../model/user.model";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const userLogin = async (req: Request, res: Response) => {
  try {
    // parse and validate payload
    const parse = userLoginSchema.safeParse(req.body);
    if (!parse.success) {
      return res.status(400).json({ error: parse.error.flatten() });
    }

    // check if user exists
    const userExist = await User.findOne({
      email: parse.data.email,
    });
    if (!userExist) {
      console.log("User not found.");
      return res.status(401).json({
        error: "Invalid email or password",
      });
    }

    // check hash password
    const checkHash = await bcrypt.compare(
      parse.data.password,
      userExist.password,
    );

    if (!checkHash) {
      console.log("Password did not matched.");
      return res.status(401).json({ error: "Invalid email or password" });
    }

    // secret key to generate strong token
    const secret = process.env.SECRET;
    if (!secret) {
      console.error("JWT_SECRET is missing from environment variables.");
      return res.status(500).json({ error: "Internal server error." });
    }

    // token to authorize login users
    const token = jwt.sign(
      { id: userExist._id, role: userExist.role },
      secret,
      { expiresIn: "1h" },
    );

    const userData = {
      id: userExist._id,
      fullName: userExist.fullName,
      email: userExist.email,
      role: userExist.role,
    };

    const isProduction = process.env.NODE_ENV === "production";
    return res
      .cookie("TOKEN", token, {
        httpOnly: true,
        sameSite: isProduction ? "none" : "lax",
        secure: isProduction,
        maxAge: 60 * 60 * 1000,
      })
      .status(200)
      .json({
        success: "Logged in successfully.",
        user: userData,
      });
  } catch (error) {
    console.log("LOGIN API ERROR!", error);
    return res
      .status(500)
      .json({ error: "Internal server error during Login." });
  }
};
