import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();
export const dbConnect = async () => {
  try {
    const dbURL = process.env.MONGO_URI;
    if (!dbURL) {
      console.error("MONGO_DB_URL is missing from environment variables.");
      return;
    }
    await mongoose.connect(dbURL);
    console.log("DB CONNECTED SUCCESSFULLY.");
  } catch (error) {
    console.log("DB CONNECTION FAILED!", error);
  }
};
