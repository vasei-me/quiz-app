import dotenv from "dotenv";
import mongoose from "mongoose";
import Quiz from "./models/Quiz.js";

dotenv.config();

const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://localhost:27017/quiz-app";

const sampleQuizzes = [
  {
    title: "JavaScript Fundamentals",
    description: "Test your knowledge of JavaScript basics",
    category: "JavaScript",
    difficulty: "Easy",
    duration: 60,
    questions: [
      {
        id: 1,
        question: "What does HTML stand for?",
        options: [
          "Hyper Text Markup Language",
          "High Tech Modern Language",
          "Hyper Transfer Markup Language",
          "Home Tool Markup Language",
        ],
        correctAnswer: 0,
        explanation: "HTML stands for Hyper Text Markup Language",
      },
      {
        id: 2,
        question: "Which of the following is a JavaScript framework?",
        options: ["React", "Django", "Laravel", "Flask"],
        correctAnswer: 0,
        explanation:
          "React is a popular JavaScript library for building user interfaces",
      },
      {
        id: 3,
        question: "What does CSS stand for?",
        options: [
          "Cascading Style Sheets",
          "Computer Style Sheets",
          "Creative Style System",
          "Colorful Style Sheets",
        ],
        correctAnswer: 0,
        explanation: "CSS stands for Cascading Style Sheets",
      },
      {
        id: 4,
        question: "Which language is used for web page styling?",
        options: ["HTML", "CSS", "JavaScript", "Python"],
        correctAnswer: 1,
        explanation: "CSS is used for styling web pages",
      },
      {
        id: 5,
        question: "What is React?",
        options: [
          "A programming language",
          "A database",
          "A JavaScript library for building user interfaces",
          "An operating system",
        ],
        correctAnswer: 2,
        explanation:
          "React is a JavaScript library for building user interfaces",
      },
    ],
    totalQuestions: 5,
    isPublished: true,
  },
  {
    title: "React Advanced Concepts",
    description: "Advanced React concepts and patterns",
    category: "React",
    difficulty: "Hard",
    duration: 90,
    questions: [
      {
        id: 1,
        question: "What is React.memo used for?",
        options: [
          "Caching API responses",
          "Optimizing performance by memoizing components",
          "Managing global state",
          "Storing component data",
        ],
        correctAnswer: 1,
        explanation:
          "React.memo is used to memoize components and prevent unnecessary re-renders",
      },
      {
        id: 2,
        question: "What hook is used for side effects in React?",
        options: ["useState", "useEffect", "useContext", "useReducer"],
        correctAnswer: 1,
        explanation:
          "useEffect hook is used for side effects like fetching data",
      },
      {
        id: 3,
        question: "What is the purpose of Context API?",
        options: [
          "Routing",
          "Global state management",
          "Animation",
          "Form handling",
        ],
        correctAnswer: 1,
        explanation: "Context API is used for global state management",
      },
    ],
    totalQuestions: 3,
    isPublished: true,
  },
  {
    title: "HTML/CSS Basics",
    description: "Learn HTML and CSS fundamentals",
    category: "HTML/CSS",
    difficulty: "Easy",
    duration: 60,
    questions: [
      {
        id: 1,
        question: "Which tag is used for the largest heading?",
        options: ["<h1>", "<h2>", "<h6>", "<heading>"],
        correctAnswer: 0,
        explanation: "<h1> is used for the largest heading",
      },
      {
        id: 2,
        question: "How do you add a comment in CSS?",
        options: [
          "// comment",
          "/* comment */",
          "<!-- comment -->",
          "# comment",
        ],
        correctAnswer: 1,
        explanation: "In CSS, comments are added with /* comment */",
      },
    ],
    totalQuestions: 2,
    isPublished: true,
  },
];

async function seedDatabase() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log("MongoDB connected");

    // Clear existing quizzes
    await Quiz.deleteMany({});
    console.log("Cleared existing quizzes");

    // Insert sample quizzes
    const insertedQuizzes = await Quiz.insertMany(sampleQuizzes);
    console.log(`${insertedQuizzes.length} quizzes inserted successfully!`);

    mongoose.disconnect();
    console.log("Database seeded and disconnected");
  } catch (error) {
    console.error("Error seeding database:", error);
    process.exit(1);
  }
}

seedDatabase();
