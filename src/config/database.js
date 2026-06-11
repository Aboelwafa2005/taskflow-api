/**
 * Database Configuration
 * Handles MongoDB connection with Mongoose
 */

import mongoose from "mongoose";

/**
 * Connect to MongoDB
 * @returns {Promise<void>}
 */
export const connectDB = async () => {
  const mongoURI = process.env.MONGODB_URI || "mongodb://localhost:27017/taskflow";

  try {
    const conn = await mongoose.connect(mongoURI, {
      // These options are defaults in Mongoose 8 but listed for clarity
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    });

    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);

    // Handle connection events
    mongoose.connection.on("error", (err) => {
      console.error("❌ MongoDB connection error:", err);
    });

    mongoose.connection.on("disconnected", () => {
      console.warn("⚠️  MongoDB disconnected. Attempting to reconnect...");
    });

    mongoose.connection.on("reconnected", () => {
      console.log("✅ MongoDB reconnected");
    });
  } catch (error) {
    console.error(`❌ MongoDB connection failed: ${error.message}`);
    throw error;
  }
};

/**
 * Disconnect from MongoDB (useful for testing)
 * @returns {Promise<void>}
 */
export const disconnectDB = async () => {
  await mongoose.connection.close();
  console.log("✅ MongoDB disconnected cleanly");
};
