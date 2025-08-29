# College Portal Server

This project is the backend for a College Portal application that allows students, teachers, and administrators to manage courses, assignments, and user accounts.

## Project Structure

```
server/
├── src/
│   ├── controllers/      # Request handlers for each route
│   │   ├── userController.js
│   │   ├── courseController.js
│   │   ├── assignmentController.js
│   │   └── index.js
│   ├── models/           # Mongoose schemas and models
│   │   ├── User.js
│   │   ├── Course.js
│   │   ├── Assignment.js
│   │   └── index.js
│   ├── routes/           # API route definitions
│   │   ├── userRoutes.js
│   │   ├── courseRoutes.js
│   │   ├── assignmentRoutes.js
│   │   └── index.js
│   ├── services/         # Business logic and database operations
│   │   ├── BaseService.js
│   │   ├── UserService.js
│   │   ├── CourseService.js
│   │   ├── AssignmentService.js
│   │   └── index.js
│   ├── middleware/       # Custom middleware functions
│   │   └── index.js
│   ├── config/           # Configuration files
│   │   └── database.js
│   └── utils/            # Utility functions
│       └── index.js
├── server.js             # Application entry point
├── package.json          # Project dependencies and scripts
├── .env                  # Environment variables (not in git)
├── .env.example          # Example environment variables
└── README.md             # Project documentation
```

## Setup Instructions

1. **Clone the repository:**

   ```bash
   git clone <repository-url>
   cd college-portal/server
   ```

2. **Install dependencies using pnpm:**

   ```bash
   pnpm install
   ```

3. **Configure environment variables:**
   Create a `.env` file in the server directory by copying `.env.example`:

   ```bash
   cp .env.example .env
   ```

   Then update the values in `.env` with your own configurations.

4. **Run the server in development mode:**
   ```bash
   pnpm dev
   ```

## API Endpoints

### Authentication

- **POST /api/users/register**: Register a new user
- **POST /api/users/login**: Login with email and password

### User Management

- **GET /api/users/profile**: Get current user profile
- **PUT /api/users/profile**: Update current user profile
- **GET /api/users/** (Admin): Get all users
- **GET /api/users/:id** (Admin): Get user by ID
- **PUT /api/users/:id** (Admin): Update user by ID
- **DELETE /api/users/:id** (Admin): Delete user

### Course Management

- **GET /api/courses/**: Get all courses
- **GET /api/courses/:id**: Get course by ID
- **POST /api/courses/** (Teacher/Admin): Create a new course
- **PUT /api/courses/:id** (Teacher/Admin): Update course
- **DELETE /api/courses/:id** (Teacher/Admin): Delete course
- **POST /api/courses/:id/enroll**: Enroll student in course
- **POST /api/courses/:id/unenroll**: Unenroll student from course
- **GET /api/courses/teacher/:id?**: Get courses taught by a teacher
- **GET /api/courses/student/:id?**: Get courses taken by a student

### Assignment Management

- **GET /api/assignments/**: Get all assignments
- **GET /api/assignments/course/:courseId**: Get assignments by course
- **GET /api/assignments/:id**: Get assignment by ID
- **POST /api/assignments/** (Teacher/Admin): Create assignment
- **PUT /api/assignments/:id** (Teacher/Admin): Update assignment
- **DELETE /api/assignments/:id** (Teacher/Admin): Delete assignment
- **POST /api/assignments/:id/submit** (Student): Submit assignment
- **POST /api/assignments/:id/grade** (Teacher/Admin): Grade submission
- **GET /api/assignments/submissions/:studentId?**: Get student submissions

## Technologies Used

- **Express.js**: Web application framework
- **MongoDB**: NoSQL database
- **Mongoose**: MongoDB object modeling
- **JSON Web Tokens**: Authentication
- **bcrypt**: Password hashing
- **dotenv**: Environment variable management
- **cors**: Cross-Origin Resource Sharing
