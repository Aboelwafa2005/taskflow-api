# TaskFlow API

A professional, production-ready REST API for task management built with Node.js, Express.js, and MongoDB.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Runtime | Node.js (ES Modules) |
| Framework | Express.js |
| Database | MongoDB + Mongoose |
| Auth | JSON Web Tokens (JWT) |
| Password Hashing | bcryptjs |
| Validation | Joi |
| Docs | Swagger / OpenAPI 3.0 |
| Security | Helmet, CORS, express-rate-limit |
| Logging | Morgan |

---

## Project Structure

```
taskflow-api/
├── src/
│   ├── config/
│   │   ├── database.js       # MongoDB connection
│   │   └── jwt.js            # JWT helpers
│   ├── controllers/
│   │   ├── auth.controller.js
│   │   └── task.controller.js
│   ├── docs/
│   │   └── swagger.js        # OpenAPI spec
│   ├── middlewares/
│   │   ├── auth.middleware.js    # JWT protect guard
│   │   ├── error.middleware.js   # Centralized error handler
│   │   └── validate.middleware.js
│   ├── models/
│   │   ├── user.model.js
│   │   └── task.model.js
│   ├── routes/
│   │   ├── auth.routes.js
│   │   └── task.routes.js
│   ├── utils/
│   │   ├── AppError.js       # Custom error class
│   │   ├── asyncHandler.js   # Async route wrapper
│   │   └── response.js       # Response helpers
│   ├── validators/
│   │   ├── auth.validator.js
│   │   └── task.validator.js
│   ├── app.js                # Express app setup
│   └── server.js             # Entry point
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

---

## Quick Start

### Prerequisites
- Node.js 18+
- MongoDB (local or Atlas)

### 1. Clone & Install

```bash
git clone https://github.com/yourname/taskflow-api.git
cd taskflow-api
npm install
```

### 2. Configure Environment

```bash
cp .env.example .env
```

Edit `.env` with your values:

```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/taskflow
JWT_SECRET=your_super_secret_key_here
JWT_EXPIRES_IN=7d
```

### 3. Run the Server

```bash
# Development (with file watching)
npm run dev

# Production
npm start
```

The API will be live at `http://localhost:5000`
Swagger docs at `http://localhost:5000/api/docs`

---

## API Reference

### Base URL
```
http://localhost:5000/api/v1
```

### Response Format

All responses follow this consistent structure:

```json
{
  "success": true,
  "message": "Operation description",
  "data": { ... }
}
```

Error responses:
```json
{
  "success": false,
  "message": "Error description"
}
```

---

## Authentication Endpoints

### Register
```http
POST /api/v1/auth/register
Content-Type: application/json

{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "password": "securePassword123"
}
```

**Response 201:**
```json
{
  "success": true,
  "message": "Account created successfully",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": "64f1a2b3c4d5e6f7a8b9c0d2",
      "name": "Jane Doe",
      "email": "jane@example.com",
      "createdAt": "2025-01-15T10:00:00.000Z"
    }
  }
}
```

### Login
```http
POST /api/v1/auth/login
Content-Type: application/json

{
  "email": "jane@example.com",
  "password": "securePassword123"
}
```

### Get Profile
```http
GET /api/v1/auth/me
Authorization: Bearer <token>
```

---

## Task Endpoints

All task endpoints require `Authorization: Bearer <token>`.

### Create Task
```http
POST /api/v1/tasks
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Design landing page",
  "description": "Create hero section, navbar, and CTA",
  "status": "todo",
  "priority": "high",
  "dueDate": "2025-12-31T23:59:59Z"
}
```

**Response 201:**
```json
{
  "success": true,
  "message": "Task created successfully",
  "data": {
    "task": {
      "_id": "64f1a2b3c4d5e6f7a8b9c0d1",
      "title": "Design landing page",
      "description": "Create hero section, navbar, and CTA",
      "status": "todo",
      "priority": "high",
      "dueDate": "2025-12-31T23:59:59.000Z",
      "userId": "64f1a2b3c4d5e6f7a8b9c0d2",
      "isOverdue": false,
      "createdAt": "2025-01-15T10:00:00.000Z",
      "updatedAt": "2025-01-15T10:00:00.000Z"
    }
  }
}
```

### Get All Tasks (with filters)
```http
GET /api/v1/tasks
Authorization: Bearer <token>
```

**Query Parameters:**

| Parameter | Type | Default | Description |
|---|---|---|---|
| `page` | integer | 1 | Page number |
| `limit` | integer | 10 | Items per page (max 100) |
| `search` | string | - | Search by title (case-insensitive) |
| `status` | string | - | Filter: `todo`, `in-progress`, `done` |
| `priority` | string | - | Filter: `low`, `medium`, `high` |
| `sortBy` | string | `createdAt` | Field to sort by |
| `sortOrder` | string | `desc` | `asc` or `desc` |

**Example with filters:**
```http
GET /api/v1/tasks?status=todo&priority=high&sortBy=dueDate&sortOrder=asc&page=1&limit=5
```

**Response 200:**
```json
{
  "success": true,
  "message": "Tasks retrieved successfully",
  "data": {
    "tasks": [ ... ]
  },
  "meta": {
    "pagination": {
      "currentPage": 1,
      "totalPages": 3,
      "totalItems": 14,
      "itemsPerPage": 5,
      "hasNextPage": true,
      "hasPrevPage": false
    }
  }
}
```

### Get Task by ID
```http
GET /api/v1/tasks/:id
Authorization: Bearer <token>
```

### Update Task
```http
PUT /api/v1/tasks/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Updated title",
  "priority": "low"
}
```

### Delete Task
```http
DELETE /api/v1/tasks/:id
Authorization: Bearer <token>
```

### Update Task Status
```http
PATCH /api/v1/tasks/:id/status
Authorization: Bearer <token>
Content-Type: application/json

{
  "status": "in-progress"
}
```

---

## Task Schema

| Field | Type | Values | Default |
|---|---|---|---|
| `title` | string | 3–100 chars | required |
| `description` | string | max 1000 chars | `""` |
| `status` | enum | `todo`, `in-progress`, `done` | `todo` |
| `priority` | enum | `low`, `medium`, `high` | `medium` |
| `dueDate` | ISO date | any valid date | `null` |
| `userId` | ObjectId | — | auto (from token) |
| `isOverdue` | boolean | — | computed virtual |

---

## Security Features

- **Helmet** — sets secure HTTP headers
- **CORS** — configurable allowed origins
- **Rate Limiting** — 100 requests per 15 minutes per IP
- **JWT** — stateless authentication with expiry
- **bcryptjs** — password hashed with 12 salt rounds
- **Joi** — input validation on all endpoints
- **Ownership checks** — users can only access their own tasks
- **Error sanitization** — stack traces hidden in production

---

## Health Check

```http
GET /api/health
```

```json
{
  "success": true,
  "message": "TaskFlow API is running",
  "data": {
    "status": "healthy",
    "timestamp": "2025-01-15T10:00:00.000Z",
    "environment": "development",
    "version": "1.0.0"
  }
}
```

---

## Environment Variables

| Variable | Required | Default | Description |
|---|---|---|---|
| `NODE_ENV` | No | `development` | `development` or `production` |
| `PORT` | No | `5000` | Server port |
| `MONGODB_URI` | Yes | — | MongoDB connection string |
| `JWT_SECRET` | Yes | — | Secret key for signing tokens |
| `JWT_EXPIRES_IN` | No | `7d` | Token expiry duration |
| `RATE_LIMIT_WINDOW_MS` | No | `900000` | Rate limit window (ms) |
| `RATE_LIMIT_MAX_REQUESTS` | No | `100` | Max requests per window |
| `ALLOWED_ORIGINS` | No | `http://localhost:3000` | Comma-separated CORS origins |

---

## License

MIT
