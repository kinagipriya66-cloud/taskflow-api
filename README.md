# TaskFlow API

A RESTful backend API for task management, built using Node.js and Express.js.

## Project Overview

TaskFlow API provides endpoints to create, retrieve, update and delete tasks. It uses temporary in-memory storage for Task CRUD operations. MongoDB integration is planned for the next development phase.

## Technologies Used

- Node.js
- Express.js
- JavaScript (ES Modules)
- Zod – Request validation
- Helmet – Security headers
- CORS – Cross-origin resource sharing
- Morgan – HTTP request logging
- Express Rate Limit – API rate limiting

## Features

- RESTful API architecture
- Versioned API routes (`/api/v1`)
- Complete CRUD operations
- Request validation using Zod
- Centralized error handling
- Security headers using Helmet
- CORS support
- Request logging using Morgan
- Rate limiting (100 requests per 15 minutes)
- Health check endpoint

## API Endpoints

Base URL: `http://localhost:5000`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/v1/tasks` | Get all tasks |
| GET | `/api/v1/tasks/:id` | Get a task by ID |
| POST | `/api/v1/tasks` | Create a task |
| PUT | `/api/v1/tasks/:id` | Update a task |
| DELETE | `/api/v1/tasks/:id` | Delete a task |
| GET | `/api/health` | Check API health |

## Example Request – Create Task

**POST** `/api/v1/tasks`

```json
{
  "text": "Complete TaskFlow API",
  "completed": false
}
```

## Validation Rules

- Task text must contain at least 3 characters.
- Task text cannot exceed 255 characters.
- Completed must be a Boolean value when provided.
- Invalid requests return HTTP 400.

## HTTP Status Codes

- 200 – Successful request
- 201 – Resource created
- 400 – Validation error
- 404 – Resource or route not found
- 429 – Too many requests
- 500 – Internal server error

## Installation and Setup

1. Clone the repository.
2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file and add:

```env
PORT=5000
```

4. Start the development server:

```bash
npm run dev
```

5. Open `http://localhost:5000` in your browser.

## API Testing

The API endpoints were tested using Thunder Client in Visual Studio Code.

## Future Improvements

- MongoDB database integration using Mongoose.
- Persistent task storage.
- Authentication and authorization.

## Author

TaskFlow API – SoftNexis Internship Project