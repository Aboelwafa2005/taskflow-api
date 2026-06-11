/**
 * Task Controller
 * Handles full CRUD for tasks with filtering, pagination, and search
 */

import Task from "../models/task.model.js";
import asyncHandler from "../utils/asyncHandler.js";
import AppError from "../utils/AppError.js";
import { sendSuccess, buildPagination } from "../utils/response.js";

/**
 * @desc    Create a new task
 * @route   POST /api/v1/tasks
 * @access  Private
 */
export const createTask = asyncHandler(async (req, res) => {
  const task = await Task.create({
    ...req.body,
    userId: req.user._id,
  });

  sendSuccess(res, 201, "Task created successfully", { task });
});

/**
 * @desc    Get all tasks for the current user
 *          Supports: pagination, search, filter by status/priority, sorting
 * @route   GET /api/v1/tasks
 * @access  Private
 */
export const getTasks = asyncHandler(async (req, res) => {
  const {
    page,
    limit,
    search,
    status,
    priority,
    sortBy,
    sortOrder,
  } = req.query;

  // Build base filter — always scoped to the current user
  const filter = { userId: req.user._id };

  // Apply optional filters
  if (status) filter.status = status;
  if (priority) filter.priority = priority;

  // Full-text search on title
  if (search) {
    filter.title = { $regex: search, $options: "i" };
  }

  // Build sort object
  const sort = { [sortBy]: sortOrder === "asc" ? 1 : -1 };

  // Calculate pagination offset
  const skip = (page - 1) * limit;

  // Execute query and count in parallel
  const [tasks, total] = await Promise.all([
    Task.find(filter).sort(sort).skip(skip).limit(limit).lean(),
    Task.countDocuments(filter),
  ]);

  const meta = buildPagination(page, limit, total);

  sendSuccess(res, 200, "Tasks retrieved successfully", { tasks }, meta);
});

/**
 * @desc    Get a single task by ID
 * @route   GET /api/v1/tasks/:id
 * @access  Private
 */
export const getTaskById = asyncHandler(async (req, res) => {
  const task = await Task.findOne({
    _id: req.params.id,
    userId: req.user._id,  // Ensure ownership
  });

  if (!task) {
    throw new AppError("Task not found.", 404);
  }

  sendSuccess(res, 200, "Task retrieved successfully", { task });
});

/**
 * @desc    Update a task
 * @route   PUT /api/v1/tasks/:id
 * @access  Private
 */
export const updateTask = asyncHandler(async (req, res) => {
  const task = await Task.findOneAndUpdate(
    { _id: req.params.id, userId: req.user._id },
    req.body,
    {
      new: true,           // Return the updated document
      runValidators: true, // Run Mongoose validators on update
    }
  );

  if (!task) {
    throw new AppError("Task not found.", 404);
  }

  sendSuccess(res, 200, "Task updated successfully", { task });
});

/**
 * @desc    Delete a task
 * @route   DELETE /api/v1/tasks/:id
 * @access  Private
 */
export const deleteTask = asyncHandler(async (req, res) => {
  const task = await Task.findOneAndDelete({
    _id: req.params.id,
    userId: req.user._id,
  });

  if (!task) {
    throw new AppError("Task not found.", 404);
  }

  sendSuccess(res, 200, "Task deleted successfully", null);
});

/**
 * @desc    Update only the status of a task
 * @route   PATCH /api/v1/tasks/:id/status
 * @access  Private
 */
export const updateTaskStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;

  const task = await Task.findOneAndUpdate(
    { _id: req.params.id, userId: req.user._id },
    { status },
    { new: true, runValidators: true }
  );

  if (!task) {
    throw new AppError("Task not found.", 404);
  }

  sendSuccess(res, 200, `Task status updated to "${status}"`, { task });
});
