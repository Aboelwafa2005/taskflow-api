/**
 * Swagger / OpenAPI Configuration
 * Sets up interactive API documentation at /api/docs
 */

import swaggerJsdoc from "swagger-jsdoc";
import swaggerUi from "swagger-ui-express";

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "TaskFlow API",
      version: "1.0.0",
      description: `
## TaskFlow REST API

A professional task management API built with Node.js, Express, and MongoDB.

### Features
- 🔐 JWT Authentication
- ✅ Full Task CRUD
- 🔍 Search, Filter & Sort
- 📄 Pagination
- 🛡️ Rate Limiting

### Authentication
All task endpoints require a Bearer token. After registering or logging in, 
copy the returned \`token\` and click **Authorize** below to authenticate.
      `,
      contact: {
        name: "TaskFlow Team",
        email: "support@taskflow.api",
      },
      license: {
        name: "MIT",
      },
    },
    servers: [
      {
        url: `http://localhost:${process.env.PORT || 5000}`,
        description: "Development Server",
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
          description: "Enter the JWT token returned from /auth/login or /auth/register",
        },
      },
      schemas: {
        Task: {
          type: "object",
          properties: {
            _id: { type: "string", example: "64f1a2b3c4d5e6f7a8b9c0d1" },
            title: { type: "string", example: "Design landing page" },
            description: { type: "string", example: "Create hero section and nav" },
            status: {
              type: "string",
              enum: ["todo", "in-progress", "done"],
              example: "todo",
            },
            priority: {
              type: "string",
              enum: ["low", "medium", "high"],
              example: "medium",
            },
            dueDate: {
              type: "string",
              format: "date-time",
              example: "2025-12-31T23:59:59Z",
            },
            userId: { type: "string", example: "64f1a2b3c4d5e6f7a8b9c0d2" },
            isOverdue: { type: "boolean", example: false },
            createdAt: { type: "string", format: "date-time" },
            updatedAt: { type: "string", format: "date-time" },
          },
        },
        User: {
          type: "object",
          properties: {
            id: { type: "string", example: "64f1a2b3c4d5e6f7a8b9c0d2" },
            name: { type: "string", example: "Jane Doe" },
            email: { type: "string", example: "jane@example.com" },
            createdAt: { type: "string", format: "date-time" },
          },
        },
        SuccessResponse: {
          type: "object",
          properties: {
            success: { type: "boolean", example: true },
            message: { type: "string", example: "Operation successful" },
            data: { type: "object" },
          },
        },
        ErrorResponse: {
          type: "object",
          properties: {
            success: { type: "boolean", example: false },
            message: { type: "string", example: "Something went wrong" },
          },
        },
        PaginationMeta: {
          type: "object",
          properties: {
            pagination: {
              type: "object",
              properties: {
                currentPage: { type: "integer", example: 1 },
                totalPages: { type: "integer", example: 5 },
                totalItems: { type: "integer", example: 48 },
                itemsPerPage: { type: "integer", example: 10 },
                hasNextPage: { type: "boolean", example: true },
                hasPrevPage: { type: "boolean", example: false },
              },
            },
          },
        },
      },
    },
    tags: [
      {
        name: "Auth",
        description: "Authentication — register, login, and profile",
      },
      {
        name: "Tasks",
        description: "Task management — create, read, update, and delete",
      },
    ],
  },
  apis: ["./src/routes/*.js"],
};

export const swaggerSpec = swaggerJsdoc(options);
export { swaggerUi };
