# TaskFlow API

A RESTful backend API for task management, built using Node.js, Express.js, MongoDB, and Mongoose.

## Project Overview

TaskFlow API is a backend application that provides RESTful endpoints to create, retrieve, update, and delete tasks.

The project uses MongoDB Atlas for cloud database storage and Mongoose for database modeling and operations. It also includes request validation, API security, error handling, search, and pagination.

## Technologies Used

- Node.js
- Express.js
- JavaScript (ES Modules)
- MongoDB Atlas – Cloud database
- Mongoose – MongoDB object modeling
- Zod – Request validation
- dotenv – Environment variable management
- Helmet – Security headers
- CORS – Cross-origin resource sharing
- Morgan – HTTP request logging
- Express Rate Limit – API rate limiting

## Features

### Core API Features

- RESTful API architecture
- Versioned API routes (`/api/v1`)
- Complete CRUD operations
- Request validation using Zod
- Centralized error handling
- Security headers using Helmet
- CORS support
- Request logging using Morgan
- Rate limiting (100 requests per 15 minutes)
- API and database health check

### MongoDB Integration

- MongoDB Atlas cloud database connection
- Mongoose schema and model
- Persistent task storage
- Task validation using Mongoose
- Automatic creation and update timestamps
- MongoDB text indexing
- Database connection pooling
- Database connection event monitoring

### Search and Pagination

- Search tasks using text queries
- Retrieve tasks page by page
- Configurable page size
- Maximum page size limit of 100

## Project Structure

```text
taskflow-api/
│
├── src/
│   ├── controllers/
│   │   └── taskController.js
│   │
│   ├── db/
│   │   └── connect.js
│   │
│   ├── middleware/
│   │   ├── security.js
│   │   └── validateTask.js
│   │
│   ├── models/
│   │   └── Task.js
│   │
│   ├── routes/
│   │   └── taskRoutes.js
│   │
│   └── utils/
│
├── screenshots/
├── tests/
├── .env
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
└── README.md
```

## API Endpoints

Base URL: `http://localhost:5000`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/v1/tasks` | Get all tasks |
| GET | `/api/v1/tasks/:id` | Get a task by ID |
| POST | `/api/v1/tasks` | Create a task |
| PUT | `/api/v1/tasks/:id` | Update a task |
| DELETE | `/api/v1/tasks/:id` | Delete a task |
| GET | `/api/health` | Check API and database health |

## Example Requests

### Create Task

**POST** `/api/v1/tasks`

```json
{
  "text": "Complete TaskFlow API",
  "completed": false
}
```

### Get All Tasks

**GET** `/api/v1/tasks`

### Search Tasks

**GET** `/api/v1/tasks?search=MongoDB`

### Pagination

**GET** `/api/v1/tasks?page=1&limit=10`

### Update Task

**PUT** `/api/v1/tasks/:id`

```json
{
  "text": "Complete MongoDB integration",
  "completed": true
}
```

### Delete Task

**DELETE** `/api/v1/tasks/:id`

Replace `:id` with the actual MongoDB task ID.

## Validation Rules

- Task text is required.
- Task text must contain at least 3 characters.
- Task text cannot exceed 255 characters.
- Completed must be a Boolean value when provided.
- Invalid requests return HTTP 400.

## HTTP Status Codes

- 200 – Successful request
- 201 – Resource created
- 400 – Validation error or invalid ID
- 404 – Resource or route not found
- 429 – Too many requests
- 500 – Internal server error
- 503 – Database unavailable (health check)

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/kinagipriya66-cloud/taskflow-api.git
```

### 2. Open the Project Folder

```bash
cd taskflow-api
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory.

Add your own MongoDB Atlas connection string:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
```

**Important:** Never upload your `.env` file or expose your MongoDB credentials on GitHub.

### 5. Start the Development Server

```bash
npm run dev
```

The API will run at:

`http://localhost:5000`

### 6. Check API Health

Open:

`http://localhost:5000/api/health`

A successful response confirms that the API and database are connected.

## Database Configuration

- Database: MongoDB Atlas
- ODM: Mongoose
- Database name: `taskflowdb`
- Collection: `tasks`
- Indexing: Text index on the task text field
- Connection pooling configured through Mongoose.

## API Testing

The API was tested using Thunder Client and PowerShell.

Testing included:

- Create, retrieve, update, and delete tasks
- MongoDB data persistence
- Search functionality
- Pagination
- Request validation
- Invalid task ID handling
- Non-existent task handling
- Database health check
- Database connection after server restart
- MongoDB text index verification

### Performance Testing

API performance was measured using PowerShell `Measure-Command` by sending 10 consecutive GET requests to the task endpoint.

**Test Results:**
- Number of requests: 10
- Average response time: 65.40 ms
- Median response time: 37.50 ms
- Fastest response time: 35.01 ms
- Slowest response time: 310.67 ms

### Database Resilience Testing

- Verified the API health check while MongoDB was connected.
- Temporarily restricted the application's IP access in MongoDB Atlas.
- Observed the application fail to establish a database connection during startup.
- Restored the IP access and successfully restarted the application.
- Verified that the API health check returned a successful database connection.

## Screenshots

API testing screenshots are available in the `screenshots/` folder.


## Database Connection Resilience

- The API server starts even if MongoDB is temporarily unavailable.
- The application retries the initial MongoDB connection every 10 seconds after a connection failure.
- Task API requests return HTTP 503 Service Unavailable when the database is disconnected.
- The health check endpoint reports the current database connection status.
- Mongoose connection events are monitored for successful connections, disconnections, and errors.
- Connection pooling is configured with a maximum pool size of 10 and a minimum pool size of 2.


## Author

TaskFlow API – SoftNexis Internship Project

**GitHub Repository:**  
https://github.com/kinagipriya66-cloud/taskflow-api