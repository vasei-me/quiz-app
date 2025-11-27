# Quiz App - Full Stack Application

## 📋 Project Structure

```
quiz-app/
├── quiz-app/           # React Frontend
│   ├── src/
│   │   ├── components/
│   │   ├── contexts/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   ├── vite.config.js
│   └── index.html
│
└── backend/            # Node.js Backend
    ├── models/
    ├── routes/
    ├── middleware/
    ├── server.js
    └── package.json
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- MongoDB (local or MongoDB Atlas)

### Installation & Running

#### 1. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file and add your MongoDB URI
# PORT=5000
# MONGODB_URI=mongodb://localhost:27017/quiz-app
# JWT_SECRET=your_secret_key

# Run backend server
npm run dev
```

Backend will run on `http://localhost:5000`

#### 2. Frontend Setup

```bash
# Navigate to quiz-app directory
cd quiz-app

# Install dependencies
npm install

# Run frontend development server
npm run dev
```

Frontend will run on `http://localhost:3000`

## 📚 API Endpoints

### Users

- `POST /api/users/register` - Register a new user
- `POST /api/users/login` - Login user
- `GET /api/users/profile` - Get user profile (requires auth)
- `GET /api/users/leaderboard` - Get top 10 users

### Quizzes

- `GET /api/quizzes` - Get all quizzes (with filters)
- `GET /api/quizzes/:id` - Get single quiz
- `POST /api/quizzes` - Create new quiz (requires auth)

### Scores

- `POST /api/scores` - Submit quiz score (requires auth)
- `GET /api/scores/user/:userId` - Get user scores
- `GET /api/scores/quiz/:quizId/leaderboard` - Get quiz leaderboard
- `GET /api/scores/stats/user/:userId` - Get user statistics

## 🎯 Features

### Current Features

- ✅ User Authentication (Register/Login)
- ✅ Quiz System with Multiple Categories
- ✅ Timer for Each Question
- ✅ Score Tracking & Leaderboard
- ✅ User Statistics
- ✅ Responsive Design

### Upcoming Features

- 🔄 Dark Mode Toggle
- 🔄 Quiz Creator Interface
- 🔄 Advanced Analytics
- 🔄 Email Notifications
- 🔄 Social Sharing

## 🛠️ Tech Stack

### Frontend

- React 18+
- Vite
- Context API for State Management

### Backend

- Node.js
- Express.js
- MongoDB + Mongoose
- JWT for Authentication
- bcryptjs for Password Hashing

A full-stack quiz application built with React.js and Node.js. This project is inspired by [roadmap.sh's Quiz App Project](https://roadmap.sh/projects/quiz-app).
