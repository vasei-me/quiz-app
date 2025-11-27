import express from "express";
import { auth } from "../middleware/auth.js";
import Quiz from "../models/Quiz.js";

const router = express.Router();

// Get all published quizzes (public)
router.get("/", async (req, res) => {
  try {
    const { category, difficulty } = req.query;
    let filter = { isPublished: true, isDraft: false };

    if (category) filter.category = category;
    if (difficulty) filter.difficulty = difficulty;

    const quizzes = await Quiz.find(filter)
      .select(
        "title description category difficulty totalQuestions attempts author createdAt"
      )
      .populate("createdBy", "name");

    res.json(quizzes);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error fetching quizzes", error: error.message });
  }
});

// Get user's quizzes (drafts + published)
router.get("/my-quizzes", auth, async (req, res) => {
  try {
    const quizzes = await Quiz.find({ createdBy: req.userId }).select(
      "title description category difficulty totalQuestions attempts isPublished isDraft createdAt"
    );

    res.json(quizzes);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error fetching your quizzes", error: error.message });
  }
});

// Get single quiz
router.get("/:id", async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id);

    if (!quiz) {
      return res.status(404).json({ message: "Quiz not found" });
    }

    res.json(quiz);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error fetching quiz", error: error.message });
  }
});

// Create new quiz
router.post("/", auth, async (req, res) => {
  try {
    const {
      title,
      description,
      category,
      difficulty,
      questions,
      tags,
      passingScore,
      duration,
    } = req.body;

    // Validation
    if (!title || !description || !questions || questions.length === 0) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    if (
      questions.some(
        (q) =>
          !q.question ||
          !q.options ||
          q.options.length < 2 ||
          q.correctAnswer === undefined
      )
    ) {
      return res.status(400).json({ message: "Invalid question format" });
    }

    const quiz = new Quiz({
      title,
      description,
      category: category || "General",
      difficulty: difficulty || "Medium",
      questions: questions.map((q, idx) => ({ ...q, id: idx + 1 })),
      totalQuestions: questions.length,
      createdBy: req.userId,
      author: { name: req.userName, email: req.userEmail },
      isDraft: true,
      isPublished: false,
      tags: tags || [],
      passingScore: passingScore || 70,
      duration: duration || 60,
    });

    await quiz.save();

    res.status(201).json({ message: "Quiz created successfully", quiz });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error creating quiz", error: error.message });
  }
});

// Update quiz (only by creator)
router.put("/:id", auth, async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id);

    if (!quiz) {
      return res.status(404).json({ message: "Quiz not found" });
    }

    if (quiz.createdBy.toString() !== req.userId) {
      return res.status(403).json({ message: "Unauthorized" });
    }

    const {
      title,
      description,
      category,
      difficulty,
      questions,
      tags,
      passingScore,
      duration,
    } = req.body;

    if (questions && questions.length > 0) {
      if (
        questions.some(
          (q) =>
            !q.question ||
            !q.options ||
            q.options.length < 2 ||
            q.correctAnswer === undefined
        )
      ) {
        return res.status(400).json({ message: "Invalid question format" });
      }
      quiz.questions = questions.map((q, idx) => ({ ...q, id: idx + 1 }));
      quiz.totalQuestions = questions.length;
    }

    if (title) quiz.title = title;
    if (description) quiz.description = description;
    if (category) quiz.category = category;
    if (difficulty) quiz.difficulty = difficulty;
    if (tags) quiz.tags = tags;
    if (passingScore !== undefined) quiz.passingScore = passingScore;
    if (duration) quiz.duration = duration;

    await quiz.save();

    res.json({ message: "Quiz updated successfully", quiz });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error updating quiz", error: error.message });
  }
});

// Publish quiz
router.patch("/:id/publish", auth, async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id);

    if (!quiz) {
      return res.status(404).json({ message: "Quiz not found" });
    }

    if (quiz.createdBy.toString() !== req.userId) {
      return res.status(403).json({ message: "Unauthorized" });
    }

    if (quiz.totalQuestions < 3) {
      return res
        .status(400)
        .json({ message: "Quiz must have at least 3 questions" });
    }

    quiz.isPublished = true;
    quiz.isDraft = false;
    await quiz.save();

    res.json({ message: "Quiz published successfully", quiz });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error publishing quiz", error: error.message });
  }
});

// Unpublish quiz
router.patch("/:id/unpublish", auth, async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id);

    if (!quiz) {
      return res.status(404).json({ message: "Quiz not found" });
    }

    if (quiz.createdBy.toString() !== req.userId) {
      return res.status(403).json({ message: "Unauthorized" });
    }

    quiz.isPublished = false;
    await quiz.save();

    res.json({ message: "Quiz unpublished successfully", quiz });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error unpublishing quiz", error: error.message });
  }
});

// Delete quiz
router.delete("/:id", auth, async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id);

    if (!quiz) {
      return res.status(404).json({ message: "Quiz not found" });
    }

    if (quiz.createdBy.toString() !== req.userId) {
      return res.status(403).json({ message: "Unauthorized" });
    }

    await Quiz.findByIdAndDelete(req.params.id);

    res.json({ message: "Quiz deleted successfully" });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error deleting quiz", error: error.message });
  }
});

// Update quiz attempts
router.patch("/:id/attempt", async (req, res) => {
  try {
    const quiz = await Quiz.findByIdAndUpdate(
      req.params.id,
      { $inc: { attempts: 1 } },
      { new: true }
    );

    res.json(quiz);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error updating quiz", error: error.message });
  }
});

export default router;
