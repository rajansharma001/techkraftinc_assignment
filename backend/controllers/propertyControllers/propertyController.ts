import { Request, Response } from "express";
import { Property } from "../../model/property.model";

export const getAllProperties = async (req: Request, res: Response) => {
  try {
    const getProperties = await Property.find();
    if (getProperties.length <= 0) {
      return res.status(404).json({ error: "Property not found." });
    }
    return res.status(200).json({
      success: "Property fetched successfully.",
      properties: getProperties,
    });
  } catch (error) {
    console.log("API ERRPR! during getting all properties", error);
    return res.status(500).json({ error: "Internal Server Error!" });
  }
};
