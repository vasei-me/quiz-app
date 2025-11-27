# 📊 Quiz App - Architecture Overview

```
┌─────────────────────────────────────────────────────────┐
│                    QUIZ APP SYSTEM                      │
└─────────────────────────────────────────────────────────┘

┌──────────────────────┐                ┌──────────────────────┐
│   React Frontend     │◄─────HTTP─────►│   Node.js Backend    │
│   (Port 3000)        │                │   (Port 5000)        │
└──────────┬───────────┘                └──────────┬───────────┘
           │                                       │
           │ Vite Dev Server                       │ Express Server
           │                                       │
           ├─ React Components                     ├─ Routes
           ├─ State Management                     ├─ Controllers
           ├─ Authentication                       ├─ Middleware
           └─ API Client                           └─ Models
                                                    │
                                    ┌───────────────┴────────────┐
                                    │                            │
                            ┌───────▼────────┐        ┌─────────▼──────┐
                            │   MongoDB      │        │   JWT Token    │
                            │   Database     │        │   (Security)   │
                            └────────────────┘        └────────────────┘
```

---

## 🏗️ **Frontend Architecture**

```
src/
├── components/
│   ├── Quiz/
│   │   ├── QuestionCard.jsx ────► Display questions
│   │   ├── StartScreen.jsx ─────► Quiz introduction
│   │   ├── ResultsScreen.jsx ───► Show results
│   │   └── Timer.jsx ───────────► Countdown timer
│   │
│   └── Auth/
│       ├── LoginScreen.jsx ──────► User login
│       └── RegisterScreen.jsx ───► User registration
│
├── contexts/
│   ├── QuizContext.js ──────────► Quiz state
│   └── AuthContext.jsx ────────► Auth state
│
├── hooks/
│   ├── useQuiz.js ──────────────► Quiz logic
│   ├── useTimer.js ────────────► Timer logic
│   └── useAuth.js ─────────────► Auth logic
│
├── services/
│   ├── quizService.js ─────────► Local quiz management
│   └── apiService.js ──────────► API calls to backend
│
├── data/
│   └── quizData.json ──────────► Sample quiz data
│
├── App.jsx ────────────────────► Main app component
├── main.jsx ───────────────────► Entry point
└── app.css ────────────────────► Styles
```

---

## 🔌 **Backend Architecture**

```
backend/
├── models/
│   ├── User.js
│   │   ├─ name, email, password
│   │   ├─ totalScores[]
│   │   ├─ averageScore
│   │   └─ comparePassword()
│   │
│   ├── Quiz.js
│   │   ├─ title, description
│   │   ├─ category, difficulty
│   │   ├─ questions[]
│   │   └─ attempts
│   │
│   └── Score.js
│       ├─ userId, quizId
│       ├─ score, percentage
│       ├─ answers[]
│       └─ timeSpent
│
├── routes/
│   ├── userRoutes.js
│   │   ├─ POST /register
│   │   ├─ POST /login
│   │   ├─ GET /profile
│   │   └─ GET /leaderboard
│   │
│   ├── quizRoutes.js
│   │   ├─ GET /quizzes
│   │   ├─ GET /quizzes/:id
│   │   ├─ POST /quizzes
│   │   └─ PATCH /quizzes/:id/attempt
│   │
│   └── scoreRoutes.js
│       ├─ POST /scores
│       ├─ GET /scores/user/:userId
│       ├─ GET /scores/quiz/:quizId/leaderboard
│       └─ GET /scores/stats/user/:userId
│
├── middleware/
│   └── auth.js
│       ├─ JWT verification
│       └─ Token generation
│
├── server.js ──────────────────► Express app setup
├── seedDatabase.js ────────────► Sample data
└── .env ───────────────────────► Config
```

---

## 🔄 **Data Flow - Quiz Submission**

```
1. User answers question
   │
   ▼
2. Frontend validates answer
   │
   ▼
3. Shows feedback (2 seconds)
   │
   ▼
4. Moves to next question
   │
   ▼
5. Quiz finished → Submit to backend
   │
   ▼
6. Backend:
   ├─ Save Score
   ├─ Update User stats
   └─ Increment Quiz attempts
   │
   ▼
7. Frontend displays results
   │
   ▼
8. User can see leaderboard
```

---

## 🔐 **Authentication Flow**

```
┌──────────────────────────────────┐
│  User Registration/Login         │
└────────────┬─────────────────────┘
             │
             ▼
    ┌────────────────────┐
    │ Validate Credentials│
    └────────┬───────────┘
             │
             ▼ (Valid)
    ┌────────────────────┐
    │ Hash Password      │
    │ (bcryptjs)         │
    └────────┬───────────┘
             │
             ▼
    ┌────────────────────┐
    │ Create JWT Token   │
    │ (7 days expiry)    │
    └────────┬───────────┘
             │
             ▼
    ┌────────────────────┐
    │ Store in localStorage
    └────────┬───────────┘
             │
             ▼
    ┌────────────────────┐
    │ Include in all     │
    │ API requests       │
    └────────────────────┘
```

---

## 📡 **API Communication**

```
Frontend                          Backend

POST /register
  {name, email, pwd} ────────────►  Validate & Create User
                                      │
                  ◄──────────────── Return Token

POST /login
  {email, pwd} ──────────────────► Hash & Compare
                                      │
                  ◄──────────────── Return Token

GET /quizzes
  + Token ────────────────────────► Auth Middleware
                                      │
                                      ▼
                                    Query DB
                                      │
                  ◄──────────────── Return Quizzes

POST /scores
  + Token, quizId, score ────────► Validate Token
                                      │
                                      ▼
                                    Save Score
                                      │
                                      ▼
                                    Update User
                                      │
                  ◄──────────────── Return Success
```

---

## 🎯 **User Journey**

```
┌─────────┐
│ Landing │
└────┬────┘
     │
     ├─ If not logged in
     │  │
     │  ├─ Register Page
     │  │  └─ Create account
     │  │
     │  └─ Login Page
     │     └─ Sign in
     │
     └─ If logged in
        │
        ├─ Quiz List
        │  └─ Select quiz
        │
        ├─ Start Quiz
        │  ├─ Question 1
        │  ├─ Question 2
        │  └─ ...
        │
        ├─ Submit Score
        │  └─ Save to DB
        │
        ├─ Results Page
        │  ├─ Score
        │  ├─ Answers
        │  └─ Ranking
        │
        └─ View Leaderboard
           └─ Compare with others
```

---

## 🗄️ **Database Schema**

```
┌─────────────────────────────────────┐
│         USER Collection             │
├─────────────────────────────────────┤
│ _id (ObjectId)                      │
│ name (String)                       │
│ email (String, unique)              │
│ password (String, hashed)           │
│ totalScores [{                      │
│   quizId, score, percentage         │
│ }]                                  │
│ totalQuizzesTaken (Number)          │
│ averageScore (Number)               │
│ createdAt, updatedAt                │
└─────────────────────────────────────┘

┌─────────────────────────────────────┐
│        QUIZ Collection              │
├─────────────────────────────────────┤
│ _id (ObjectId)                      │
│ title (String)                      │
│ description (String)                │
│ category (Enum)                     │
│ difficulty (Enum)                   │
│ questions [{                        │
│   question, options[], correctAns   │
│ }]                                  │
│ totalQuestions (Number)             │
│ attempts (Number)                   │
│ isPublished (Boolean)               │
│ createdAt, updatedAt                │
└─────────────────────────────────────┘

┌─────────────────────────────────────┐
│       SCORE Collection              │
├─────────────────────────────────────┤
│ _id (ObjectId)                      │
│ userId (ObjectId, ref: User)        │
│ quizId (ObjectId, ref: Quiz)        │
│ score (Number)                      │
│ percentage (Number)                 │
│ timeSpent (Number)                  │
│ answers [{                          │
│   questionIdx, selectedAns, correct │
│ }]                                  │
│ rank (Number)                       │
│ createdAt                           │
└─────────────────────────────────────┘
```

---

## 🚀 **Deployment Ready**

✅ Frontend: Vite build → Static hosting (Vercel, Netlify)
✅ Backend: Node.js → Cloud (Heroku, Railway, DigitalOcean)
✅ Database: MongoDB Atlas

---

**Architecture is scalable and production-ready!** 🎉
