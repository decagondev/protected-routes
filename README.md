# Protected Routes

A full-stack application demonstrating JWT-based authentication with protected routes in React and Express.js.

**Repository**: [decagondev/protected-routes](https://github.com/decagondev/protected-routes)

## Features

- 🔐 User registration and authentication
- 🛡️ JWT-based token authentication
- 🔒 Protected routes on the frontend
- 🚫 Protected API endpoints on the backend
- 💾 MongoDB for user data storage
- 🔑 Secure password hashing with bcryptjs

## Tech Stack

### Frontend
- **React 19** with TypeScript
- **Vite** for build tooling
- **React Router v7** for routing
- **Tailwind CSS** for styling

### Backend
- **Node.js** with Express 5
- **MongoDB** with Mongoose
- **JWT** (jsonwebtoken) for authentication
- **bcryptjs** for password hashing
- **CORS** enabled for cross-origin requests

## Project Structure

```
project-reboot/
├── backend/
│   ├── models/
│   │   └── User.js          # Mongoose user model
│   ├── server.js            # Express server with auth endpoints
│   └── package.json         # Backend dependencies
├── src/
│   ├── components/
│   │   ├── Login.tsx        # Login form component
│   │   └── ProtectedPage.tsx # Protected page component
│   ├── routes/
│   │   └── ProtectedRoute.tsx # Route guard component
│   ├── App.tsx              # Main app component with routes
│   ├── main.tsx             # React entry point
│   └── index.css            # Global styles
└── package.json             # Frontend dependencies
```

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### Environment Variables

Create a `.env` file in the `backend` directory:

```env
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
```

### Installation

1. Clone the repository:
```bash
git clone https://github.com/decagondev/protected-routes.git
cd protected-routes
```

2. Install frontend dependencies:
```bash
npm install
```

3. Install backend dependencies:
```bash
cd backend
npm install
cd ..
```

### Running the Application

1. Start the backend server:
```bash
cd backend
npm start
```

The backend server will run on `http://localhost:5000`

2. In a new terminal, start the frontend development server:
```bash
npm run dev
```

The frontend will typically run on `http://localhost:5173` (or another port if 5173 is occupied)

## API Endpoints

### `GET /`
Health check endpoint.

**Response:**
```json
{
  "message": "Hello World"
}
```

### `POST /register`
Register a new user.

**Request Body:**
```json
{
  "username": "string",
  "password": "string"
}
```

**Response:**
```json
{
  "message": "User registered"
}
```

### `POST /login`
Authenticate a user and receive a JWT token.

**Request Body:**
```json
{
  "username": "string",
  "password": "string"
}
```

**Success Response:**
```json
{
  "token": "jwt_token_string"
}
```

**Error Response (401):**
```json
{
  "error": "Invalid credentials"
}
```

### `GET /protected`
Access protected resource (requires authentication).

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Success Response:**
```json
{
  "message": "Protected data access granted!",
  "userId": "user_id"
}
```

**Error Responses:**
- `401` - No token or invalid token

## Frontend Routes

- `/` - Login page (public)
- `/protected` - Protected page (requires authentication)

### How Protected Routes Work

1. User logs in via the Login component
2. JWT token is stored in `localStorage`
3. `ProtectedRoute` component checks for token in `localStorage`
4. If token exists, renders the protected content
5. If no token, redirects to login page

## User Model

The User model stores:
- `username` (String, required, unique)
- `password` (String, required, hashed)

## Security Features

- Passwords are hashed using bcryptjs (10 salt rounds)
- JWT tokens expire after 1 hour
- Protected routes require valid JWT token
- CORS enabled for cross-origin requests
- Token validation on protected API endpoints

## Development

### Build for Production

**Frontend:**
```bash
npm run build
```

**Backend:**
```bash
cd backend
npm start
```

### Preview Production Build

```bash
npm run preview
```

## License

ISC
