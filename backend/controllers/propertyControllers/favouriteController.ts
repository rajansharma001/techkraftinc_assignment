import { Request, Response } from "express";
import { Favourite } from "../../model/favourite.model";
import { Property } from "../../model/property.model";

// manage favourite or not
export const favourite = async (req: Request, res: Response) => {
  try {
    const propertyId = req.params.propertyId as string;
    if (!propertyId) {
      return res.status(400).json({ error: "Property is required." });
    }

    // check if property exists
    const propertyExists = await Property.findById(propertyId);
    if (!propertyExists) {
      return res.status(404).json({ error: "Property not found." });
    }

    if (!req.user) {
      return res
        .status(401)
        .json({ error: "Please login to add property in favourites." });
    }

    const userId = req.user?.id;

    // check favourite
    const favouriteExists = await Favourite.findOne({
      userId,
      propertyId,
    });

    if (favouriteExists) {
      await Favourite.deleteOne({
        userId,
        propertyId,
      });
      return res
        .status(200)
        .json({ success: "Property removed from favourites." });
    } else {
      await Favourite.create({
        userId,
        propertyId,
      });
      return res.status(201).json({ success: "Property added to favourites." });
    }
  } catch (error) {
    console.log("API ERROR during managing favourite.", error);
    return res.status(500).json({ error: "Internal server error!" });
  }
};

// fetch my favourites

export const myFavourites = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.id;
    console.log("API CALLED:", userId);

    // get myfavourites
    const favourites = await Favourite.find({ userId }).populate("propertyId");
    console.log("FAV fetched successfully.", favourites);
    return res.status(200).json({
      success: "Your favourite properties fetched successfully.",
      favourites,
    });
  } catch (error) {
    console.log("API ERROR during fetching favourite.", error);
    return res.status(500).json({ error: "Internal server error!" });
  }
};
