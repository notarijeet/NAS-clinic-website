import mongoose from "mongoose";
import { env } from "./env";

export async function connectDatabase(): Promise<boolean> {
  if (!env.MONGODB_URI) {
    console.warn(
      "[db] MONGODB_URI is not set. Server running without a database connection."
    );
    return false;
  }

  try {
    await mongoose.connect(env.MONGODB_URI, {
      serverSelectionTimeoutMS: 5000,
    });
    console.info("[db] Connected to MongoDB.");
    return true;
  } catch (error) {
    console.error("[db] MongoDB connection failed:", error);
    if (env.NODE_ENV === "production") {
      throw error;
    }
    return false;
  }
}

export function isDatabaseConnected(): boolean {
  return mongoose.connection.readyState === 1;
}
