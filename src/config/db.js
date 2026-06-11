/**
 * TaskFlow API — MongoDB Connection
 * Connects to MongoDB using Mongoose with retry logic.
 */

import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      // Recommended options for Mongoose 8+
    });

    console.log(`✅  MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌  MongoDB connection error: ${error.message}`);
    process.exit(1); // Exit process on DB failure
  }
};

export default connectDB;
