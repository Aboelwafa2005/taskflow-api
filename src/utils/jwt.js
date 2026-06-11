/**
 * TaskFlow API — JWT Utilities
 * Sign and verify JSON Web Tokens.
 */

import jwt from 'jsonwebtoken';

/**
 * Generate a signed JWT for a user.
 * @param {string|object} payload - Data to embed (e.g. { id })
 * @returns {string} Signed JWT
 */
export const generateToken = (payload) =>
  jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });

/**
 * Verify and decode a JWT.
 * @param {string} token
 * @returns {object} Decoded payload
 * @throws {JsonWebTokenError|TokenExpiredError}
 */
export const verifyToken = (token) =>
  jwt.verify(token, process.env.JWT_SECRET);
