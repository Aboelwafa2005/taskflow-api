/**
 * TaskFlow API - Server Entry Point
 * Bootstraps the Express application and connects to MongoDB
 */

import dotenv from "dotenv";
dotenv.config();

import app from "./app.js";
import { connectDB } from "./config/database.js";

const PORT = process.env.PORT || 5000;

const gracefulShutdown = (signal) => {
  console.log(`\n⚠️  ${signal} received. Shutting down gracefully...`);
  process.exit(0);
};

process.on("SIGTERM", () => gracefulShutdown("SIGTERM"));
process.on("SIGINT", () => gracefulShutdown("SIGINT"));

process.on("unhandledRejection", (err) => {
  console.error("❌ UNHANDLED REJECTION:", err.message);
  process.exit(1);
});

process.on("uncaughtException", (err) => {
  console.error("❌ UNCAUGHT EXCEPTION:", err.message);
  process.exit(1);
});

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log("\n🚀 ================================");
      console.log(`   TaskFlow API is running!`);
      console.log(`   Mode:    ${process.env.NODE_ENV || "development"}`);
      console.log(`   Port:    ${PORT}`);
      console.log(`   Docs:    http://localhost:${PORT}/api/docs`);
      console.log("🚀 ================================\n");
    });
  } catch (error) {
    console.error("❌ Failed to start server:", error.message);
    process.exit(1);
  }
};

startServer();
