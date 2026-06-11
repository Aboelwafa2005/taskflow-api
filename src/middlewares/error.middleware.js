/**
 * Error Handling Middleware
 * Centralized error processing for the entire application
 */

import AppError from "../utils/AppError.js";

// ================================
// Mongoose Error Handlers
// ================================

/** Handle Mongoose CastError (invalid ObjectId) */
const handleCastError = (err) => {
  const message = `Invalid ${err.path}: ${err.value}`;
  return new AppError(message, 400);
};

/** Handle Mongoose duplicate key error */
const handleDuplicateKeyError = (err) => {
  const field = Object.keys(err.keyValue)[0];
  const value = err.keyValue[field];
  const message = `${field} "${value}" is already in use. Please use a different value.`;
  return new AppError(message, 409);
};

/** Handle Mongoose validation error */
const handleValidationError = (err) => {
  const errors = Object.values(err.errors).map((el) => el.message);
  const message = `Validation failed: ${errors.join(". ")}`;
  return new AppError(message, 400);
};

// ================================
// JWT Error Handlers
// ================================

/** Handle invalid JWT signature */
const handleJWTError = () =>
  new AppError("Invalid token. Please log in again.", 401);

/** Handle expired JWT */
const handleJWTExpiredError = () =>
  new AppError("Your session has expired. Please log in again.", 401);

// ================================
// Response Formatters
// ================================

/** Development: include full stack trace */
const sendErrorDev = (err, res) => {
  res.status(err.statusCode).json({
    success: false,
    message: err.message,
    stack: err.stack,
    error: err,
  });
};

/** Production: sanitized error for clients */
const sendErrorProd = (err, res) => {
  // Operational, trusted errors → send details to client
  if (err.isOperational) {
    return res.status(err.statusCode).json({
      success: false,
      message: err.message,
    });
  }

  // Unknown/programming errors → hide details
  console.error("❌ UNEXPECTED ERROR:", err);
  return res.status(500).json({
    success: false,
    message: "Something went wrong. Please try again later.",
  });
};

// ================================
// 404 Handler
// ================================

/**
 * Handle requests to undefined routes
 */
export const notFound = (req, res, next) => {
  next(new AppError(`Route ${req.method} ${req.originalUrl} not found`, 404));
};

// ================================
// Global Error Handler
// ================================

/**
 * Centralized error handler middleware
 * Must have 4 parameters for Express to treat it as error middleware
 */
export const errorHandler = (err, req, res, next) => {
  err.statusCode = err.statusCode || 500;
  err.message = err.message || "Internal Server Error";

  if (process.env.NODE_ENV === "development") {
    return sendErrorDev(err, res);
  }

  // Transform known Mongoose/JWT errors into AppErrors
  let error = { ...err, message: err.message };

  if (err.name === "CastError") error = handleCastError(err);
  if (err.code === 11000) error = handleDuplicateKeyError(err);
  if (err.name === "ValidationError") error = handleValidationError(err);
  if (err.name === "JsonWebTokenError") error = handleJWTError();
  if (err.name === "TokenExpiredError") error = handleJWTExpiredError();

  return sendErrorProd(error, res);
};
