import { useCallback, useState } from "react";
import { QuizService } from "../services/quizService";

export const useQuiz = (quizData) => {
  const [quizState, setQuizState] = useState({
    currentQuestionIndex: 0,
    score: 0,
    isQuizStarted: false,
    isQuizFinished: false,
    userAnswers: [],
    showFeedback: false,
    currentFeedback: null,
  });

  const quizService = new QuizService(quizData);

  const startQuiz = useCallback(() => {
    setQuizState((prev) => ({
      ...prev,
      isQuizStarted: true,
      currentQuestionIndex: 0,
      score: 0,
      isQuizFinished: false,
      userAnswers: [],
      showFeedback: false,
      currentFeedback: null,
    }));
  }, []);

  const answerQuestion = useCallback(
    (selectedAnswer) => {
      const validation = quizService.validateAnswer(
        quizState.currentQuestionIndex,
        selectedAnswer
      );

      const newScore = validation.isCorrect
        ? quizState.score + 1
        : quizState.score;

      const userAnswer = {
        questionIndex: quizState.currentQuestionIndex,
        selectedAnswer,
        isCorrect: validation.isCorrect,
        correctAnswer: validation.correctAnswer,
      };

      setQuizState((prev) => ({
        ...prev,
        score: newScore,
        showFeedback: true,
        currentFeedback: validation,
        userAnswers: [...prev.userAnswers, userAnswer],
      }));

      setTimeout(() => {
        moveToNextQuestion();
      }, 2000);
    },
    [quizState.currentQuestionIndex, quizState.score, quizService]
  );

  const moveToNextQuestion = useCallback(() => {
    setQuizState((prev) => {
      const nextIndex = prev.currentQuestionIndex + 1;
      const isFinished = nextIndex >= quizService.getAllQuestions().length;

      return {
        ...prev,
        currentQuestionIndex: nextIndex,
        showFeedback: false,
        currentFeedback: null,
        isQuizFinished: isFinished,
      };
    });
  }, [quizService]);

  const handleTimeUp = useCallback(() => {
    setQuizState((prev) => ({
      ...prev,
      score: Math.max(0, prev.score - 1),
      showFeedback: true,
      currentFeedback: {
        isCorrect: false,
        correctAnswer: quizService.getQuestion(prev.currentQuestionIndex)
          .correctAnswer,
        userAnswer: null,
      },
      userAnswers: [
        ...prev.userAnswers,
        {
          questionIndex: prev.currentQuestionIndex,
          selectedAnswer: null,
          isCorrect: false,
          correctAnswer: quizService.getQuestion(prev.currentQuestionIndex)
            .correctAnswer,
        },
      ],
    }));

    setTimeout(() => {
      moveToNextQuestion();
    }, 2000);
  }, [moveToNextQuestion, quizService]);

  const restartQuiz = useCallback(() => {
    setQuizState({
      currentQuestionIndex: 0,
      score: 0,
      isQuizStarted: false,
      isQuizFinished: false,
      userAnswers: [],
      showFeedback: false,
      currentFeedback: null,
    });
  }, []);

  const currentQuestion =
    quizState.isQuizStarted && !quizState.isQuizFinished
      ? quizService.getQuestion(quizState.currentQuestionIndex)
      : null;

  return {
    quizState,
    quizInfo: quizService.getQuizInfo(),
    currentQuestion,
    startQuiz,
    answerQuestion,
    handleTimeUp,
    restartQuiz,
    totalQuestions: quizService.getAllQuestions().length,
  };
};
