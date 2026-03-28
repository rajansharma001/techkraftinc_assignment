import { Router } from "express";
import { verifyToken } from "../middleware/verifyToken";
import { getAllProperties } from "../controllers/propertyControllers/propertyController";

export const propertyRoutes = Router();

propertyRoutes.get("/all-properties", getAllProperties);
