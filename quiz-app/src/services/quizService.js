// SRP: Single Responsibility - فقط مدیریت داده‌های کویز
export class QuizService {
  constructor(quizData) {
    this.quizData = quizData;
  }

  getQuizInfo() {
    return {
      title: this.quizData.title,
      description: this.quizData.description,
      totalQuestions: this.quizData.questions.length,
    };
  }

  getQuestion(index) {
    return this.quizData.questions[index];
  }

  validateAnswer(questionIndex, selectedAnswer) {
    const question = this.getQuestion(questionIndex);
    return {
      isCorrect: question.correctAnswer === selectedAnswer,
      correctAnswer: question.correctAnswer,
    };
  }

  getAllQuestions() {
    return this.quizData.questions;
  }
}
