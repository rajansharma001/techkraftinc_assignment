import { Router } from "express";
import { UserRegistration } from "../controllers/authControllers/userRegistrationController";
import { userLogin } from "../controllers/authControllers/userLoginController";
import { sessionController } from "../controllers/authControllers/sessionController";
import { logoutController } from "../controllers/authControllers/logoutController";
import { verifyToken } from "../middleware/verifyToken";

export const authRoutes = Router();

authRoutes.post("/register", UserRegistration);
authRoutes.post("/login", userLogin);
authRoutes.get("/session", verifyToken, sessionController);
authRoutes.post("/logout", logoutController);
