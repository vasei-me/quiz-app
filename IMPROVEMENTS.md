# 🎯 Quiz App - بهبودیهای جدید و Backend

## ✨ **ویژگی های اضافه شده:**

### 🔐 **1. Authentication System**

- ✅ Register / Login with JWT
- ✅ Password hashing with bcryptjs
- ✅ Secure token storage
- ✅ Profile management

### 🗄️ **2. Backend API (Node.js + Express + MongoDB)**

- ✅ User Management API
- ✅ Quiz CRUD Operations
- ✅ Score Submission & Tracking
- ✅ Leaderboard System
- ✅ User Statistics

### 📊 **3. Data Models**

```
User: name, email, password, avatar, scores, stats
Quiz: title, category, difficulty, questions, attempts
Score: userId, quizId, score, answers, timeSpent, rank
```

### 🎨 **4. UI Enhancements**

- ✅ Authentication Forms (Login/Register)
- ✅ Form Validation
- ✅ Error Messages
- ✅ Loading States
- ✅ Responsive Design

### 🏆 **5. Advanced Features**

- Quiz Categories (JavaScript, React, HTML/CSS, etc.)
- Difficulty Levels (Easy, Medium, Hard)
- Time Tracking per Quiz
- User Rankings & Leaderboard
- Score History
- User Statistics Dashboard

---

## 📁 **Project Structure**

```
quiz-app/
├── quiz-app/                    # ⚛️ React Frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── Quiz/
│   │   │   │   ├── QuestionCard.jsx
│   │   │   │   ├── ResultsScreen.jsx
│   │   │   │   ├── StartScreen.jsx
│   │   │   │   └── Timer.jsx
│   │   │   └── Auth/              # ✨ NEW
│   │   │       ├── LoginScreen.jsx
│   │   │       └── RegisterScreen.jsx
│   │   ├── contexts/
│   │   │   ├── QuizContext.js
│   │   │   └── AuthContext.jsx    # ✨ NEW
│   │   ├── hooks/
│   │   │   ├── useQuiz.js
│   │   │   ├── useTimer.js
│   │   │   └── useAuth.js         # ✨ NEW
│   │   ├── services/
│   │   │   ├── quizService.js
│   │   │   └── apiService.js      # ✨ NEW
│   │   ├── App.jsx
│   │   ├── app.css
│   │   └── main.jsx
│   ├── package.json
│   ├── vite.config.js
│   └── index.html
│
├── backend/                      # 🔌 Node.js Backend ✨ NEW
│   ├── models/
│   │   ├── User.js
│   │   ├── Quiz.js
│   │   └── Score.js
│   ├── routes/
│   │   ├── userRoutes.js
│   │   ├── quizRoutes.js
│   │   └── scoreRoutes.js
│   ├── middleware/
│   │   └── auth.js
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── README.md
├── install-backend.bat
└── IMPROVEMENTS.md              # ✨ This file
```

---

## 🚀 **نحوه اجرا:**

### **Step 1: نصب Backend**

```bash
cd backend
npm install
```

### **Step 2: راه‌اندازی MongoDB**

- اگر MongoDB local دارید: MongoDB service را شروع کنید
- یا از MongoDB Atlas استفاده کنید

### **Step 3: تنظیم .env**

```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/quiz-app
JWT_SECRET=your_super_secret_key
NODE_ENV=development
```

### **Step 4: اجرای Backend**

```bash
npm run dev
# Backend runs on http://localhost:5000
```

### **Step 5: اجرای Frontend**

```bash
cd quiz-app
npm run dev
# Frontend runs on http://localhost:3000
```

---

## 📡 **API Endpoints**

### Users

```
POST   /api/users/register          - ثبت نام
POST   /api/users/login             - ورود
GET    /api/users/profile           - دریافت پروفایل
GET    /api/users/leaderboard       - برترین کاربران
```

### Quizzes

```
GET    /api/quizzes                 - لیست تمام کویزها
GET    /api/quizzes?category=React  - فیلتر بر اساس دسته‌بندی
GET    /api/quizzes/:id             - دریافت یک کویز
POST   /api/quizzes                 - ایجاد کویز جدید
PATCH  /api/quizzes/:id/attempt     - افزایش تعداد تلاش‌ها
```

### Scores

```
POST   /api/scores                       - ثبت امتیاز
GET    /api/scores/user/:userId         - امتیازات کاربر
GET    /api/scores/quiz/:quizId/leaderboard - برترین‌های هر کویز
GET    /api/scores/stats/user/:userId   - آمار کاربر
```

---

## 🎁 **Bonus Features Ready to Implement**

### درخواست‌های آینده:

- [ ] Dark Mode Toggle
- [ ] Email Verification
- [ ] Social Login (Google, GitHub)
- [ ] Quiz Creator Dashboard
- [ ] Advanced Analytics
- [ ] Real-time Notifications
- [ ] Mobile App (React Native)
- [ ] AI-Generated Questions
- [ ] Video Explanations
- [ ] Certificate Generation

---

## 💾 **نمونه داده برای Database**

```javascript
// Sample User
{
  name: "علی رضایی",
  email: "ali@example.com",
  password: "hashed_password",
  totalScores: [
    { quizId: "...", score: 85, totalQuestions: 10, percentage: 85 }
  ],
  totalQuizzesTaken: 5,
  averageScore: 78
}

// Sample Quiz
{
  title: "JavaScript Fundamentals",
  category: "JavaScript",
  difficulty: "Easy",
  questions: [
    {
      question: "JavaScript چه چیزی است؟",
      options: ["A", "B", "C", "D"],
      correctAnswer: 0,
      explanation: "JavaScript یک زبان برنامه‌نویسی است..."
    }
  ]
}
```

---

## 🔒 **امنیت**

- ✅ Password Hashing (bcryptjs)
- ✅ JWT Authentication
- ✅ CORS Protection
- ✅ Input Validation
- ✅ Error Handling

---

## 🎯 **نتیجه‌گیری**

شما اکنون یک **Full Stack Quiz Application** داریم با:

- ✅ Frontend کامل (React + Vite)
- ✅ Backend مکمل (Node.js + Express + MongoDB)
- ✅ System احراز هویت
- ✅ Leaderboard و Statistics
- ✅ Multiple Quiz Categories

**حالا آماده انتشار است!** 🚀
