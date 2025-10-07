# Auth API

A simple Node.js authentication API using Express, MongoDB, and JWT.

## Features

- User registration and login
- JWT-based authentication
- Password hashing with bcrypt
- Protected routes with middleware

## Installation

1. Clone the repository
2. Install dependencies: `npm install`
3. Set up environment variables in `.env`
4. Start MongoDB locally or update MONGO_URI for cloud
5. Seed the database with sample users: `npm run seed`
6. Run the server: `npm start` (runs on http://localhost:3000)

## API Endpoints

- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user profile (protected)
- `GET /api/auth/users` - Get all users (protected)

## Sample Users

After running `npm run seed`, you can login with these credentials:

- **john@example.com** / 123456
- **alice@example.com** / password123
- **bob@example.com** / mypassword

## Usage

Use tools like Postman to test the endpoints. Include JWT token in Authorization header for protected routes.
