import { Request, Response } from "express";
import { userSchema } from "../../schemas/userSchema";
import { User } from "../../model/user.model";
import bcrypt from "bcryptjs";

export const UserRegistration = async (req: Request, res: Response) => {
  try {
    // parse and validate payload
    const parse = userSchema.safeParse(req.body);
    if (!parse.success) {
      return res.status(400).json({ error: parse.error.flatten() });
    }

    // check if user already exists
    const userExist = await User.findOne({ email: parse.data.email });
    if (userExist) {
      return res.status(400).json({
        error: `User with email: ${parse.data.email} already exist. Please proceed to login.`,
      });
    }

    // hash password
    const hashedPassword = await bcrypt.hash(parse.data.password, 10);

    // create a new user
    const newUser = await User.create({
      ...parse.data,
      password: hashedPassword,
    });

    // user response without password
    const newUserWithoutPassword = {
      id: newUser._id,
      fullName: newUser.fullName,
      email: newUser.email,
      role: newUser.role,
    };

    return res.status(201).json({
      success: "Registration Successful",
      user: newUserWithoutPassword,
    });
  } catch (error) {
    console.log("REGISTRATION API ERROR!", error);
    return res
      .status(500)
      .json({ error: "Internal server error during registration." });
  }
};
