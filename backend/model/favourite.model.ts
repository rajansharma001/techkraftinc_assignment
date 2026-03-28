import mongoose from "mongoose";

const favouriteSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Types.ObjectId,
    ref: "User",
    required: true,
  },
  propertyId: {
    type: mongoose.Types.ObjectId,
    ref: "Property",
    required: true,
  },
});

export const Favourite = mongoose.model("Favourite", favouriteSchema);
