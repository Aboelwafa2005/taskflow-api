/**
 * Async Handler Utility
 * Wraps async route handlers to automatically catch errors
 * and pass them to the centralized error handler
 *
 * @param {Function} fn - Async express route handler
 * @returns {Function} Express middleware function
 *
 * @example
 * router.get('/tasks', asyncHandler(async (req, res) => {
 *   const tasks = await Task.find();
 *   res.json({ success: true, data: tasks });
 * }));
 */
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

export default asyncHandler;
