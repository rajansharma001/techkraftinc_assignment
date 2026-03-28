import mongoose from "mongoose";

const PropertySchema = new mongoose.Schema({
  title: {
    type: String,
  },
  address: {
    type: String,
  },
  price: {
    type: Number,
  },
});

export const Property = mongoose.model("Property", PropertySchema);
