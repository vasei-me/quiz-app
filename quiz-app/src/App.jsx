import { useState } from "react";
import "./App.css";
import LoginScreen from "./components/Auth/LoginScreen";
import RegisterScreen from "./components/Auth/RegisterScreen";
import UserDashboard from "./components/Dashboard/UserDashboard";
import Leaderboard from "./components/Leaderboard/Leaderboard";
import MyQuizzes from "./components/Quiz/MyQuizzes";
import QuestionCard from "./components/Quiz/QuestionCard";
import QuizBrowser from "./components/Quiz/QuizBrowser";
import QuizBuilder from "./components/Quiz/QuizBuilder";
import ResultsScreen from "./components/Quiz/ResultsScreen";
import StartScreen from "./components/Quiz/StartScreen";
import Timer from "./components/Quiz/Timer";
import Navigation from "./components/UI/Navigation";
import ThemeToggle from "./components/UI/ThemeToggle";
import quizData from "./data/quizData.json";
import { useAuth } from "./hooks/useAuth";
import { useQuiz } from "./hooks/useQuiz";

function App() {
  const { isAuthenticated, logout, user } = useAuth();
  const [showRegister, setShowRegister] = useState(false);
  const [currentPage, setCurrentPage] = useState("browse");
  const [selectedQuizId, setSelectedQuizId] = useState(null);
  const [isEditingQuiz, setIsEditingQuiz] = useState(false);

  if (!isAuthenticated) {
    return (
      <>
        <ThemeToggle />
        {showRegister ? (
          <div>
            <RegisterScreen onRegisterSuccess={() => {}} />
            <div
              style={{ textAlign: "center", marginTop: "20px", color: "white" }}
            >
              <button
                onClick={() => setShowRegister(false)}
                style={{ padding: "10px 20px", cursor: "pointer" }}
              >
                Already have an account? Login
              </button>
            </div>
          </div>
        ) : (
          <div>
            <LoginScreen onLoginSuccess={() => {}} />
            <div
              style={{ textAlign: "center", marginTop: "20px", color: "white" }}
            >
              <button
                onClick={() => setShowRegister(true)}
                style={{ padding: "10px 20px", cursor: "pointer" }}
              >
                Don't have an account? Register
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  const {
    quizState,
    quizInfo,
    currentQuestion,
    startQuiz,
    answerQuestion,
    handleTimeUp,
    restartQuiz,
    totalQuestions,
  } = useQuiz(quizData);

  const renderTimer = () => (
    <Timer
      duration={60}
      onTimeUp={handleTimeUp}
      isRunning={
        quizState.isQuizStarted &&
        !quizState.isQuizFinished &&
        !quizState.showFeedback
      }
    />
  );

  // If editing or creating a quiz
  if (isEditingQuiz) {
    return (
      <>
        <ThemeToggle />
        <div className="app">
          <div className="container">
            <button
              onClick={() => {
                setIsEditingQuiz(false);
                setSelectedQuizId(null);
                setCurrentPage("my-quizzes");
              }}
              style={{
                marginBottom: "20px",
                padding: "8px 16px",
                cursor: "pointer",
                background: "rgba(255,255,255,0.2)",
                color: "white",
                border: "none",
                borderRadius: "5px",
              }}
            >
              ← Back to My Quizzes
            </button>

            <QuizBuilder
              quizId={selectedQuizId}
              onSuccess={() => {
                setIsEditingQuiz(false);
                setSelectedQuizId(null);
                setCurrentPage("my-quizzes");
              }}
            />
          </div>
        </div>
      </>
    );
  }

  // If کویز شروع شده است، صفحه کویز نمایش دهید
  if (quizState.isQuizStarted || quizState.isQuizFinished) {
    return (
      <>
        <ThemeToggle />
        <div className="app">
          <div className="container">
            <button
              onClick={() => {
                restartQuiz();
                setCurrentPage("browse");
              }}
              style={{
                marginBottom: "20px",
                padding: "8px 16px",
                cursor: "pointer",
                background: "rgba(255,255,255,0.2)",
                color: "white",
                border: "none",
                borderRadius: "5px",
              }}
            >
              ← Back to Browse
            </button>

            {!quizState.isQuizStarted && !quizState.isQuizFinished && (
              <StartScreen quizInfo={quizInfo} onStart={startQuiz} />
            )}

            {quizState.isQuizStarted &&
              !quizState.isQuizFinished &&
              currentQuestion && (
                <QuestionCard
                  question={currentQuestion}
                  currentIndex={quizState.currentQuestionIndex}
                  totalQuestions={totalQuestions}
                  onAnswer={answerQuestion}
                  showFeedback={quizState.showFeedback}
                  feedback={quizState.currentFeedback}
                  timerComponent={renderTimer()}
                />
              )}

            {quizState.isQuizFinished && (
              <ResultsScreen
                score={quizState.score}
                totalQuestions={totalQuestions}
                userAnswers={quizState.userAnswers}
                questions={quizData.questions}
                onRestart={() => {
                  restartQuiz();
                  setCurrentPage("browse");
                }}
              />
            )}
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <ThemeToggle />
      <Navigation currentPage={currentPage} onPageChange={setCurrentPage} />
      <div className="app main-content">
        <div className="container">
          {currentPage === "browse" && (
            <QuizBrowser
              onSelectQuiz={(quizId) => {
                setSelectedQuizId(quizId);
                startQuiz();
              }}
            />
          )}

          {currentPage === "dashboard" && <UserDashboard user={user} />}

          {currentPage === "leaderboard" && <Leaderboard />}

          {currentPage === "my-quizzes" && (
            <MyQuizzes
              onCreateNew={() => {
                setSelectedQuizId(null);
                setIsEditingQuiz(true);
              }}
              onSelectQuiz={(quizId) => {
                setSelectedQuizId(quizId);
                setIsEditingQuiz(true);
              }}
            />
          )}

          {currentPage === "create-quiz" && (
            <QuizBuilder
              onSuccess={() => {
                setCurrentPage("my-quizzes");
              }}
            />
          )}
        </div>
      </div>
    </>
  );
}

export default App;
