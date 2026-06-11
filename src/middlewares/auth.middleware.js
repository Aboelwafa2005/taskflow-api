/**
 * Authentication Middleware
 * Protects routes by verifying JWT tokens
 */

import { verifyToken } from "../config/jwt.js";
import User from "../models/user.model.js";
import AppError from "../utils/AppError.js";
import asyncHandler from "../utils/asyncHandler.js";

/**
 * Protect routes — requires a valid Bearer token
 * Attaches the authenticated user to req.user
 */
export const protect = asyncHandler(async (req, res, next) => {
  let token;

  // Extract token from Authorization header
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer ")
  ) {
    token = req.headers.authorization.split(" ")[1];
  }

  if (!token) {
    throw new AppError(
      "You are not logged in. Please log in to access this route.",
      401
    );
  }

  // Verify and decode the token
  const decoded = verifyToken(token);

  // Check if the user still exists in the database
  const currentUser = await User.findById(decoded.id);
  if (!currentUser) {
    throw new AppError(
      "The user belonging to this token no longer exists.",
      401
    );
  }

  // Grant access — attach user to request
  req.user = currentUser;
  next();
});
