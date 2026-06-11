/**
 * TaskFlow API — ApiResponse Utility
 *
 * Enforces a consistent response envelope across all endpoints:
 * { success, message, data, meta? }
 */

/**
 * Send a success response.
 * @param {import('express').Response} res
 * @param {object} options
 * @param {string}  options.message  - Human-readable message
 * @param {*}       [options.data]   - Response payload
 * @param {object}  [options.meta]   - Pagination / extra metadata
 * @param {number}  [options.status] - HTTP status code (default 200)
 */
export const sendSuccess = (res, { message, data = null, meta = null, status = 200 }) => {
  const body = { success: true, message };
  if (data !== null) body.data = data;
  if (meta !== null) body.meta = meta;
  return res.status(status).json(body);
};

/**
 * Send an error response.
 * @param {import('express').Response} res
 * @param {object} options
 * @param {string}  options.message  - Human-readable error
 * @param {*}       [options.errors] - Validation errors or details
 * @param {number}  [options.status] - HTTP status code (default 400)
 */
export const sendError = (res, { message, errors = null, status = 400 }) => {
  const body = { success: false, message };
  if (errors !== null) body.errors = errors;
  return res.status(status).json(body);
};
