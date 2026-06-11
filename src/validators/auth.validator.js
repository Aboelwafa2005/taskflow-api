/**
 * Auth Validators
 * Joi schemas for authentication routes
 */

import Joi from "joi";

/**
 * Schema for user registration
 */
export const registerSchema = Joi.object({
  name: Joi.string().min(2).max(50).trim().required().messages({
    "string.min": "Name must be at least 2 characters",
    "string.max": "Name cannot exceed 50 characters",
    "any.required": "Name is required",
  }),

  email: Joi.string().email().trim().lowercase().required().messages({
    "string.email": "Please provide a valid email address",
    "any.required": "Email is required",
  }),

  password: Joi.string().min(8).max(64).required().messages({
    "string.min": "Password must be at least 8 characters",
    "string.max": "Password cannot exceed 64 characters",
    "any.required": "Password is required",
  }),
});

/**
 * Schema for user login
 */
export const loginSchema = Joi.object({
  email: Joi.string().email().trim().lowercase().required().messages({
    "string.email": "Please provide a valid email address",
    "any.required": "Email is required",
  }),

  password: Joi.string().required().messages({
    "any.required": "Password is required",
  }),
});
