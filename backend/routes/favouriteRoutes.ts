import { Router } from "express";
import { verifyToken } from "../middleware/verifyToken";
import {
  favourite,
  myFavourites,
} from "../controllers/propertyControllers/favouriteController";

export const favouriteRoutes = Router();

favouriteRoutes.post("/action/:propertyId", verifyToken, favourite);
favouriteRoutes.get("/get-fav-properties", verifyToken, myFavourites);
