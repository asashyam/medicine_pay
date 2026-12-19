import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config({ path: "./config/.env" });

const connectDB = async () => {
  console.log("Mongo URI exists:", !!process.env.MONGO_URI);

  console.log(
    "Mongo URI host:",
    process.env.MONGO_URI?.split("@")[1]?.split("/")[0]
  );

  try {
    await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 10000,
    });

    console.log("MongoDB connected successfully");
  } catch (error) {
    console.error("MongoDB error name:", error.name);
    console.error("MongoDB error:", error.message);
    throw error;
  }
};

export default connectDB;