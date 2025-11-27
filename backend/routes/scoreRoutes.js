import express from "express";
import { auth } from "../middleware/auth.js";
import Quiz from "../models/Quiz.js";
import Score from "../models/Score.js";
import User from "../models/User.js";

const router = express.Router();

// Submit score
router.post("/", auth, async (req, res) => {
  try {
    const { quizId, score, totalQuestions, answers, timeSpent } = req.body;

    const percentage = Math.round((score / totalQuestions) * 100);

    const newScore = new Score({
      userId: req.userId,
      quizId,
      score,
      totalQuestions,
      percentage,
      timeSpent,
      answers,
    });

    await newScore.save();

    // Update user statistics
    const user = await User.findById(req.userId);
    user.totalScores.push({
      quizId,
      score,
      totalQuestions,
      percentage,
    });
    user.totalQuizzesTaken += 1;

    const totalScore = user.totalScores.reduce(
      (sum, s) => sum + s.percentage,
      0
    );
    user.averageScore = Math.round(totalScore / user.totalScores.length);

    await user.save();

    // Update quiz attempts
    await Quiz.findByIdAndUpdate(quizId, { $inc: { attempts: 1 } });

    res.status(201).json({
      message: "Score submitted successfully",
      score: newScore,
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error submitting score", error: error.message });
  }
});

// Get user scores
router.get("/user/:userId", async (req, res) => {
  try {
    const scores = await Score.find({ userId: req.params.userId })
      .populate("quizId", "title category")
      .sort({ createdAt: -1 });

    res.json(scores);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error fetching scores", error: error.message });
  }
});

// Get quiz leaderboard
router.get("/quiz/:quizId/leaderboard", async (req, res) => {
  try {
    const leaderboard = await Score.find({ quizId: req.params.quizId })
      .populate("userId", "name email")
      .sort({ score: -1, timeSpent: 1 })
      .limit(10);

    const rankedLeaderboard = leaderboard.map((entry, index) => ({
      ...entry.toObject(),
      rank: index + 1,
    }));

    res.json(rankedLeaderboard);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error fetching leaderboard", error: error.message });
  }
});

// Get user stats
router.get("/stats/user/:userId", auth, async (req, res) => {
  try {
    const scores = await Score.find({ userId: req.params.userId });
    const user = await User.findById(req.params.userId);

    const stats = {
      totalQuizzesTaken: user.totalQuizzesTaken,
      averageScore: user.averageScore,
      bestScore: Math.max(...scores.map((s) => s.percentage), 0),
      totalTimeSpent: scores.reduce((sum, s) => sum + (s.timeSpent || 0), 0),
    };

    res.json(stats);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error fetching stats", error: error.message });
  }
});

export default router;
