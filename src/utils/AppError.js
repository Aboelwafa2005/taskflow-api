/**
 * AppError Class
 * Custom error class for operational errors with HTTP status codes
 *
 * @example
 * throw new AppError("User not found", 404);
 * throw new AppError("Unauthorized", 401);
 */
class AppError extends Error {
  /**
   * @param {string} message - Human-readable error message
   * @param {number} statusCode - HTTP status code
   */
  constructor(message, statusCode) {
    super(message);

    this.statusCode = statusCode;
    this.status = `${statusCode}`.startsWith("4") ? "fail" : "error";
    this.isOperational = true; // Marks as a known, expected error

    // Capture clean stack trace (excluding this constructor)
    Error.captureStackTrace(this, this.constructor);
  }
}

export default AppError;
