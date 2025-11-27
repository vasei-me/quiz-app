const StartScreen = ({ quizInfo, onStart }) => {
  return (
    <div className="start-screen">
      <div className="quiz-card">
        <h1>{quizInfo.title}</h1>
        <p>{quizInfo.description}</p>
        <div className="quiz-info">
          <p>Number of questions: {quizInfo.totalQuestions}</p>
          <p>Time limit: 1 minute per question</p>
          <p>Scoring: +1 for correct, -1 for time out</p>
        </div>
        <button className="start-button" onClick={onStart}>
          Start Quiz
        </button>
      </div>
    </div>
  );
};

export default StartScreen;
