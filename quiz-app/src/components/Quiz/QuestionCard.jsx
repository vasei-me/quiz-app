const QuestionCard = ({
  question,
  currentIndex,
  totalQuestions,
  onAnswer,
  showFeedback,
  feedback,
  timerComponent,
}) => {
  const handleAnswerClick = (answerIndex) => {
    if (!showFeedback) {
      onAnswer(answerIndex);
    }
  };

  const getButtonClass = (optionIndex) => {
    if (!showFeedback) return "answer-button";

    if (optionIndex === feedback.correctAnswer) {
      return "answer-button correct";
    } else if (optionIndex === feedback.userAnswer && !feedback.isCorrect) {
      return "answer-button incorrect";
    }
    return "answer-button";
  };

  return (
    <div className="question-screen">
      <div className="quiz-card">
        <div className="question-header">
          <h2>
            Question {currentIndex + 1} of {totalQuestions}
          </h2>
          {timerComponent}
        </div>

        <div className="question-text">
          <h3>{question.question}</h3>
        </div>

        <div className="answers-container">
          {question.options.map((option, index) => (
            <button
              key={index}
              className={getButtonClass(index)}
              onClick={() => handleAnswerClick(index)}
              disabled={showFeedback}
            >
              {option}
            </button>
          ))}
        </div>

        {showFeedback && (
          <div
            className={`feedback ${
              feedback.isCorrect ? "correct" : "incorrect"
            }`}
          >
            {feedback.isCorrect
              ? "✅ Correct!"
              : `❌ Incorrect! The correct answer is: ${
                  question.options[feedback.correctAnswer]
                }`}
          </div>
        )}
      </div>
    </div>
  );
};

export default QuestionCard;
