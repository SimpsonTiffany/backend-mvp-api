# backend-mvp-api
Overview

This project is a production-ready backend REST API built using Node.js, Express, and Sequelize. The application demonstrates modern backend development practices including relational data modeling, authentication, authorization concepts, and cloud deployment readiness. It was developed as a capstone project to showcase backend engineering skills and real-world API design.

The API supports multiple resource types, user authentication with JSON Web Tokens (JWT), and follows RESTful conventions with proper HTTP methods and status codes.

Technology Stack
Node.js
Express.js
Sequelize ORM
SQLite (local development)
JWT Authentication
bcrypt (password hashing)
Postman (API testing & documentation)

Features
RESTful API architecture
Relational database with Sequelize ORM
User registration and login
Secure password hashing with bcrypt
JWT-based authentication
Protected routes using authentication middleware
Multiple resource types with CRUD operations
Proper error handling and status codes
Ready for cloud deployment (Render-compatible)

Data Models
User
  id
  email
  password (hashed)
  role (user)

Project
  id
  name
  description
  userId (owner)

Task
  id
  title
  status
  projectId

API Endpoints
Authentication & Users
Method	  Endpoint	      Description
POST	  /users/register	  Register a new user
POST	  /users/login	    Login and receive JWT token
Projects
Method	  Endpoint	    Description
GET	      /projects	    Get all projects
POST	    /projects	    Create a new project (authenticated)
Tasks
Method	  Endpoint	    Description
GET	      /tasks	      Get all tasks
POST	    /tasks	      Create a new task
Authentication Guide
Register User

POST /users/register

{
  "email": "user1@test.com",
  "password": "password123"
}

Login User

POST /users/login

{
  "email": "user1@test.com",
  "password": "password123"
}


Response:

{
  "token": "JWT_TOKEN_HERE"
}

Authorization Header

For protected routes, include this header:

Authorization: Bearer JWT_TOKEN_HERE

Error Handling
The API uses proper HTTP status codes:
200 – Success
201 – Resource created
400 – Bad request
401 – Unauthorized
404 – Not found
500 – Server error

Testing
All endpoints were tested using Postman.
The Postman collection includes:
  User registration
  User login
  Authenticated requests
  CRUD examples

Deployment
The application is structured for deployment on Render or similar platforms.
Environment Variables
PORT=3000
JWT_SECRET=secretkey


Known Limitations
JWT authentication and protected routes are implemented and functional.
Due to time constraints, final authorization validation for certain protected resource creation endpoints is documented and partially implemented.

What This Project Demonstrates
  Understanding of backend API architecture
  Secure authentication concepts
  ORM-based relational data modeling
  RESTful endpoint design
  Professional documentation practices
  Readiness for real-world backend deployment

Author
Tiffany Simpson
