/**
 * Validation Middleware
 * Uses Joi schemas to validate incoming request data
 */

import AppError from "../utils/AppError.js";

/**
 * Middleware factory that validates request data against a Joi schema
 *
 * @param {Object} schema - Joi validation schema
 * @param {string} [source="body"] - Which part of req to validate: "body", "query", "params"
 * @returns {Function} Express middleware function
 *
 * @example
 * router.post('/register', validate(registerSchema), authController.register);
 */
const validate = (schema, source = "body") => {
  return (req, res, next) => {
    const { error, value } = schema.validate(req[source], {
      abortEarly: false,   // Collect all errors, not just the first
      stripUnknown: true,  // Remove unknown fields
      convert: true,       // Type coercion (e.g. string "true" → boolean)
    });

    if (error) {
      const errorMessages = error.details.map((detail) =>
        detail.message.replace(/['"]/g, "")
      );
      throw new AppError(`Validation failed: ${errorMessages.join(". ")}`, 400);
    }

    // Replace req[source] with the sanitized, validated value
    req[source] = value;
    next();
  };
};

export default validate;
