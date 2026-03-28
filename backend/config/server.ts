import express, { Response, Request } from "express";
import dotenv from "dotenv";
import CookieParser from "cookie-parser";
import cors from "cors";
import { dbConnect } from "./dbConnect";
import { UserRegistration } from "../controllers/authControllers/userRegistrationController";
import { userLogin } from "../controllers/authControllers/userLoginController";
import { verifyToken } from "../middleware/verifyToken";
import { verifyRole } from "../middleware/verifyRole";
import { authRoutes } from "../routes/authRoutes";
import { favouriteRoutes } from "../routes/favouriteRoutes";
import { propertyRoutes } from "../routes/propertyRoutes";
const app = express();

dotenv.config();
dbConnect();
const PORT = process.env.PORT || 7000;
app.use(express.json());
app.use(CookieParser());
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  }),
);

// server check
app.get("/", (req: Request, res: Response) => {
  res.send("Hi, I'm server.");
});

// auth routes
app.use("/api/auth", authRoutes);

// favourite routes
app.use("/api/fav", favouriteRoutes);

// properties rotues
app.use("/api/properties", propertyRoutes);

// notify if route does not match
app.use((req, res) => {
  console.log("Unmatched Route", req.method, req.path);
  res.status(404).json({ error: "Route not found by Express Backend!" });
});

app.listen(PORT, () => {
  console.log(`Server running at port ${PORT}`);
});
