/**
 * Auth Controller
 * Handles registration, login, and profile retrieval
 */

import User from "../models/user.model.js";
import { generateToken } from "../config/jwt.js";
import asyncHandler from "../utils/asyncHandler.js";
import AppError from "../utils/AppError.js";
import { sendSuccess } from "../utils/response.js";

/**
 * @desc    Register a new user
 * @route   POST /api/v1/auth/register
 * @access  Public
 */
export const register = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;

  // Check if email is already registered
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    throw new AppError("An account with this email already exists.", 409);
  }

  // Create the user (password is hashed in pre-save hook)
  const user = await User.create({ name, email, password });

  // Issue a JWT token
  const token = generateToken({ id: user._id });

  sendSuccess(res, 201, "Account created successfully", {
    token,
    user: user.toPublicJSON(),
  });
});

/**
 * @desc    Authenticate user and return token
 * @route   POST /api/v1/auth/login
 * @access  Public
 */
export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  // Find user and include the password field (excluded by default)
  const user = await User.findOne({ email }).select("+password");

  if (!user || !(await user.comparePassword(password))) {
    throw new AppError("Invalid email or password.", 401);
  }

  // Issue a JWT token
  const token = generateToken({ id: user._id });

  sendSuccess(res, 200, "Logged in successfully", {
    token,
    user: user.toPublicJSON(),
  });
});

/**
 * @desc    Get the currently authenticated user's profile
 * @route   GET /api/v1/auth/me
 * @access  Private
 */
export const getMe = asyncHandler(async (req, res) => {
  // req.user is attached by the protect middleware
  sendSuccess(res, 200, "Profile retrieved successfully", {
    user: req.user.toPublicJSON(),
  });
});
