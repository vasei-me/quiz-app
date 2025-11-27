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

## 📝 Sample Quiz Data

To add sample quizzes to MongoDB:

```javascript
{
  title: "JavaScript Fundamentals Quiz",
  description: "Test your knowledge of JavaScript basics",
  category: "JavaScript",
  difficulty: "Easy",
  questions: [
    {
      id: 1,
      question: "What does HTML stand for?",
      options: ["Hyper Text Markup Language", "High Tech Modern Language", ...],
      correctAnswer: 0,
      explanation: "HTML stands for Hyper Text Markup Language"
    }
  ],
  totalQuestions: 5,
  isPublished: true
}
```

## 🔐 Authentication

The app uses JWT tokens for authentication. Tokens are stored in localStorage and included in request headers:

```
Authorization: Bearer <token>
```

## 📞 Support

For issues or questions, please open an issue on GitHub.
