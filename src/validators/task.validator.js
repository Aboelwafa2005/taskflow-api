/**
 * Task Validators
 * Joi schemas for task CRUD routes
 */

import Joi from "joi";
import { TASK_STATUS, TASK_PRIORITY } from "../models/task.model.js";

const statusValues = Object.values(TASK_STATUS);
const priorityValues = Object.values(TASK_PRIORITY);

/**
 * Schema for creating a task
 */
export const createTaskSchema = Joi.object({
  title: Joi.string().min(3).max(100).trim().required().messages({
    "string.min": "Title must be at least 3 characters",
    "string.max": "Title cannot exceed 100 characters",
    "any.required": "Task title is required",
  }),

  description: Joi.string().max(1000).trim().allow("").default("").messages({
    "string.max": "Description cannot exceed 1000 characters",
  }),

  status: Joi.string()
    .valid(...statusValues)
    .default(TASK_STATUS.TODO)
    .messages({
      "any.only": `Status must be one of: ${statusValues.join(", ")}`,
    }),

  priority: Joi.string()
    .valid(...priorityValues)
    .default(TASK_PRIORITY.MEDIUM)
    .messages({
      "any.only": `Priority must be one of: ${priorityValues.join(", ")}`,
    }),

  dueDate: Joi.date().iso().allow(null).default(null).messages({
    "date.format": "Due date must be a valid ISO 8601 date",
  }),
});

/**
 * Schema for updating a task (all fields optional)
 */
export const updateTaskSchema = Joi.object({
  title: Joi.string().min(3).max(100).trim().messages({
    "string.min": "Title must be at least 3 characters",
    "string.max": "Title cannot exceed 100 characters",
  }),

  description: Joi.string().max(1000).trim().allow("").messages({
    "string.max": "Description cannot exceed 1000 characters",
  }),

  status: Joi.string()
    .valid(...statusValues)
    .messages({
      "any.only": `Status must be one of: ${statusValues.join(", ")}`,
    }),

  priority: Joi.string()
    .valid(...priorityValues)
    .messages({
      "any.only": `Priority must be one of: ${priorityValues.join(", ")}`,
    }),

  dueDate: Joi.date().iso().allow(null).messages({
    "date.format": "Due date must be a valid ISO 8601 date",
  }),
}).min(1); // At least one field required

/**
 * Schema for updating task status only
 */
export const updateStatusSchema = Joi.object({
  status: Joi.string()
    .valid(...statusValues)
    .required()
    .messages({
      "any.only": `Status must be one of: ${statusValues.join(", ")}`,
      "any.required": "Status is required",
    }),
});

/**
 * Schema for task list query parameters
 */
export const taskQuerySchema = Joi.object({
  page: Joi.number().integer().min(1).default(1),
  limit: Joi.number().integer().min(1).max(100).default(10),
  search: Joi.string().trim().max(100).allow("").default(""),
  status: Joi.string().valid(...statusValues, "").allow("").default(""),
  priority: Joi.string().valid(...priorityValues, "").allow("").default(""),
  sortBy: Joi.string()
    .valid("createdAt", "updatedAt", "dueDate", "title", "priority")
    .default("createdAt"),
  sortOrder: Joi.string().valid("asc", "desc").default("desc"),
});
