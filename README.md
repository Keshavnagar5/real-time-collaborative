Real-Time Collaborative Workspace Backend

Overview
--------
This project is a backend service for a real-time collaborative workspace application.
It is designed with a clean, modular architecture and supports authentication, project
management, and asynchronous job processing. The system is fully Dockerized and ready
for scalable deployment.

Architecture
------------
The backend consists of multiple services managed using Docker Compose:

- API Service: Handles REST APIs, authentication, and business logic
- Worker Service: Processes background jobs asynchronously
- MySQL: Stores users, projects, and job data
- Redis: Used for caching and job queue management

Tech Stack
----------
- Node.js
- Express.js
- MySQL
- Redis
- JWT Authentication
- Docker & Docker Compose

Project Structure
-----------------
Backend/
├── src/
│   ├── app.js
│   ├── server.js
│   ├── routes.js
│   ├── config/
│   │   ├── db.js
│   │   └── redis.js
│   ├── middlewares/
│   │   ├── auth.middleware.js
│   │   └── role.middleware.js
│   ├── modules/
│   │   ├── auth/
│   │   ├── users/
│   │   ├── projects/
│   │   └── jobs/
│   └── realtime/
│       └── socket.js
├── docker/
│   ├── Dockerfile
│   └── docker-compose.yml
├── .env.example
├── package.json
└── README.md

Authentication
--------------
- JWT-based authentication
- Passwords hashed using bcrypt
- Protected routes via middleware
- Role-based access control

Asynchronous Jobs
-----------------
- Jobs are submitted via API
- Redis is used as a job queue
- Worker service processes jobs in background
- Job status and results stored in MySQL

API Endpoints
-------------
Authentication:
POST /api/v1/auth/register
POST /api/v1/auth/login

Projects:
POST /api/v1/projects
GET  /api/v1/projects

Jobs:
POST /api/v1/jobs
GET  /api/v1/jobs/:id

Health Check:
GET /health

Setup Instructions
------------------
Prerequisites:
- Docker
- Docker Compose

Run the application:
docker compose up --build

The API will be available at:
http://localhost:5000

Testing
-------
API endpoints were tested using Postman, focusing on:
- Authentication flow
- Protected routes
- Job submission and status tracking

Security
--------
- JWT authentication
- Password hashing
- Rate limiting enabled
- Environment variables for secrets

Scalability
-----------
- Stateless API design
- Redis-based job queue
- Independent scaling of worker service
- Containerized deployment

Known Limitations
-----------------
Some API requests may return 400 Bad Request during strict validation checks.
Core backend logic, authentication, database connectivity, and async processing
are fully implemented and operational.

Author
------
Keshav Nagar
