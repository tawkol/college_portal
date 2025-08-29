# College Portal

A comprehensive web application for educational institutions that provides a centralized platform for course management, student tracking, and academic communication.

## Overview

College Portal is a full-stack application built with React, Node.js, and MongoDB that connects students and faculty in a unified digital environment. The platform streamlines course enrollment, assignment submission, and institutional announcements through an intuitive interface.

## Features

- **Authentication System**: Secure login and registration for students and faculty
- **Course Management**: Browse, enroll, and manage courses with detailed information
- **Assignment Handling**: Submit and track assignments with feedback system
- **Announcements**: Campus-wide and course-specific announcement distribution
- **Quiz System**: Online quiz creation, distribution, and automated grading
- **Responsive Design**: Optimized interface for both desktop and mobile devices
- **Internationalization**: Multi-language support (English, Spanish, French)

## Tech Stack

### Frontend

- React 19 with TypeScript
- Material UI 7 for component library
- Redux Toolkit for state management
- React Router for navigation
- Vite for build tooling
- Vitest for testing

### Backend

- Node.js with Express
- MongoDB for database
- JWT for authentication
- zod for validation

## Project Structure

```
college-portal/
├── client/               # Frontend React application
│   ├── src/
│   │   ├── components/   # Reusable UI components
│   │   ├── pages/        # Page components
│   │   ├── services/     # API services
│   │   ├── store/        # Redux store
│   │   ├── i18n/         # Internationalization
│   │   ├── utils/        # Utility functions
│   │   └── types/        # TypeScript type definitions
│   ├── public/           # Static assets
│
└── server/               # Backend Node.js application
    ├── src/
    │   ├── controllers/  # Request handlers
    │   ├── models/       # Database models
    │   ├── routes/       # API routes
    │   ├── middleware/   # Express middleware
    │   ├── services/     # Business logic
    │   └── utils/        # Utility functions
```

## Getting Started

### Prerequisites

- Node.js (v18+)
- MongoDB
- pnpm

### Installation

1. Clone the repository:

```bash
git clone https://github.com/tawkol/college_portal.git
cd college-portal
```

2. Install dependencies:

```bash
# Install server dependencies
cd server
pnpm install

# Install client dependencies
cd ../client
pnpm install
```

3. Set up environment variables:

```
# Create .env files in both client and server directories
```

4. Start development servers:

```bash
# Start server
cd server
pnpm dev

# In another terminal, start client
cd client
pnpm dev
```

5. Access the application:

```
Client: http://localhost:5173
Server: http://localhost:3000
```

## Testing

Run the test suite:

```bash
# Client tests
cd client
pnpm test

# Server tests
cd server
pnpm test
```

## Deployment

The application can be deployed using Docker or traditional hosting:

```bash
# Build client for production
cd client
pnpm build

# Start server in production mode
cd server
pnpm start
```

## License

[MIT](LICENSE)

## Contributors

- [tawkol](https://github.com/tawkol)
