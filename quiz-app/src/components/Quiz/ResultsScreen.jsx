const ResultsScreen = ({
  score,
  totalQuestions,
  userAnswers,
  questions,
  onRestart,
}) => {
  const percentage = Math.round((score / totalQuestions) * 100);

  return (
    <div className="results-screen">
      <div className="quiz-card">
        <h1>Quiz Completed!</h1>

        <div className="score-summary">
          <h2>
            Your Score: {score}/{totalQuestions} ({percentage}%)
          </h2>
          <div className="score-bar">
            <div
              className="score-fill"
              style={{ width: `${percentage}%` }}
            ></div>
          </div>
        </div>

        <div className="results-details">
          <h3>Detailed Results:</h3>
          {userAnswers.map((answer, index) => (
            <div key={index} className="result-item">
              <div className="question-result">
                <strong>Q{index + 1}:</strong> {questions[index].question}
              </div>
              <div
                className={`answer-result ${
                  answer.isCorrect ? "correct" : "incorrect"
                }`}
              >
                Your answer:{" "}
                {answer.selectedAnswer !== null
                  ? questions[index].options[answer.selectedAnswer]
                  : "No answer (time out)"}
                {!answer.isCorrect && (
                  <span className="correct-answer">
                    Correct answer:{" "}
                    {questions[index].options[answer.correctAnswer]}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        <button className="restart-button" onClick={onRestart}>
          Take Quiz Again
        </button>
      </div>
    </div>
  );
};

export default ResultsScreen;
