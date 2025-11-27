import { useEffect, useState } from "react";
import apiService from "../../services/apiService";
import QuestionForm from "./QuestionForm";

const QuizBuilder = ({ quizId = null, onSuccess }) => {
  const [mode, setMode] = useState("edit"); // edit, view, addQuestion
  const [quizInfo, setQuizInfo] = useState({
    title: "",
    description: "",
    category: "General",
    difficulty: "Medium",
    duration: 60,
    tags: "",
    passingScore: 70,
    allowRetake: true,
  });
  const [questions, setQuestions] = useState([]);
  const [editingQuestionIndex, setEditingQuestionIndex] = useState(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (quizId) {
      loadQuiz();
    }
  }, [quizId]);

  const loadQuiz = async () => {
    try {
      setLoading(true);
      const data = await apiService.getQuiz(quizId);
      setQuizInfo({
        title: data.title,
        description: data.description,
        category: data.category,
        difficulty: data.difficulty,
        duration: data.duration,
        tags: data.tags ? data.tags.join(", ") : "",
        passingScore: data.passingScore,
        allowRetake: data.allowRetake,
      });
      setQuestions(data.questions);
    } catch (error) {
      setError("Failed to load quiz: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleQuizInfoChange = (field, value) => {
    setQuizInfo({ ...quizInfo, [field]: value });
  };

  const handleSaveQuestion = (questionData) => {
    if (editingQuestionIndex !== null) {
      // Update existing question
      const newQuestions = [...questions];
      newQuestions[editingQuestionIndex] = questionData;
      setQuestions(newQuestions);
      setEditingQuestionIndex(null);
    } else {
      // Add new question
      setQuestions([...questions, questionData]);
    }
    setMode("edit");
  };

  const handleDeleteQuestion = (index) => {
    if (window.confirm("Are you sure you want to delete this question?")) {
      setQuestions(questions.filter((_, i) => i !== index));
    }
  };

  const handleSubmitQuiz = async (publish = false) => {
    if (!quizInfo.title.trim()) {
      setError("Quiz title is required");
      return;
    }

    if (!quizInfo.description.trim()) {
      setError("Quiz description is required");
      return;
    }

    if (questions.length < 3) {
      setError("Quiz must have at least 3 questions");
      return;
    }

    try {
      setSaving(true);
      const quizData = {
        title: quizInfo.title,
        description: quizInfo.description,
        category: quizInfo.category,
        difficulty: quizInfo.difficulty,
        duration: parseInt(quizInfo.duration),
        tags: quizInfo.tags
          .split(",")
          .map((tag) => tag.trim())
          .filter((tag) => tag),
        passingScore: parseInt(quizInfo.passingScore),
        questions: questions,
      };

      if (quizId) {
        await apiService.updateQuiz(quizId, quizData);
      } else {
        await apiService.createQuiz(quizData);
      }

      if (publish && !quizId) {
        // Note: publish will be done after creation
      }

      setError("");
      onSuccess && onSuccess();
    } catch (error) {
      setError("Failed to save quiz: " + error.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="quiz-builder-loading">Loading quiz...</div>;
  }

  return (
    <div className="quiz-builder">
      <div className="quiz-builder-container">
        {error && <div className="error-message">{error}</div>}

        {mode === "edit" && (
          <div className="quiz-builder-main">
            <div className="quiz-info-section">
              <h2>✏️ {quizId ? "Edit Quiz" : "Create New Quiz"}</h2>

              <div className="form-group">
                <label>Quiz Title *</label>
                <input
                  type="text"
                  value={quizInfo.title}
                  onChange={(e) =>
                    handleQuizInfoChange("title", e.target.value)
                  }
                  placeholder="Enter quiz title"
                  maxLength="100"
                />
              </div>

              <div className="form-group">
                <label>Description *</label>
                <textarea
                  value={quizInfo.description}
                  onChange={(e) =>
                    handleQuizInfoChange("description", e.target.value)
                  }
                  placeholder="Describe your quiz"
                  rows="3"
                  maxLength="500"
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Category</label>
                  <select
                    value={quizInfo.category}
                    onChange={(e) =>
                      handleQuizInfoChange("category", e.target.value)
                    }
                  >
                    <option value="General">General</option>
                    <option value="JavaScript">JavaScript</option>
                    <option value="React">React</option>
                    <option value="HTML/CSS">HTML/CSS</option>
                    <option value="Advanced">Advanced</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Difficulty</label>
                  <select
                    value={quizInfo.difficulty}
                    onChange={(e) =>
                      handleQuizInfoChange("difficulty", e.target.value)
                    }
                  >
                    <option value="Easy">Easy</option>
                    <option value="Medium">Medium</option>
                    <option value="Hard">Hard</option>
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Time Per Question (seconds)</label>
                  <input
                    type="number"
                    min="10"
                    max="300"
                    value={quizInfo.duration}
                    onChange={(e) =>
                      handleQuizInfoChange("duration", e.target.value)
                    }
                  />
                </div>

                <div className="form-group">
                  <label>Passing Score (%)</label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={quizInfo.passingScore}
                    onChange={(e) =>
                      handleQuizInfoChange("passingScore", e.target.value)
                    }
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Tags (comma separated)</label>
                <input
                  type="text"
                  value={quizInfo.tags}
                  onChange={(e) => handleQuizInfoChange("tags", e.target.value)}
                  placeholder="e.g., beginner, tutorial, practice"
                />
              </div>

              <div className="form-group checkbox">
                <input
                  type="checkbox"
                  id="allowRetake"
                  checked={quizInfo.allowRetake}
                  onChange={(e) =>
                    handleQuizInfoChange("allowRetake", e.target.checked)
                  }
                />
                <label htmlFor="allowRetake">
                  Allow users to retake this quiz
                </label>
              </div>
            </div>

            <div className="questions-section">
              <h3>📝 Questions ({questions.length})</h3>

              {questions.length === 0 && (
                <div className="empty-state">
                  <p>No questions yet. Add your first question!</p>
                </div>
              )}

              {questions.map((question, index) => (
                <div key={index} className="question-preview">
                  <div className="question-header">
                    <span className="question-number">Q{index + 1}</span>
                    <span className="question-text">{question.question}</span>
                  </div>
                  <div className="question-details">
                    <span className="option-count">
                      {question.options.length} options
                    </span>
                  </div>
                  <div className="question-actions">
                    <button
                      className="btn-small btn-edit"
                      onClick={() => {
                        setEditingQuestionIndex(index);
                        setMode("edit");
                      }}
                    >
                      ✏️ Edit
                    </button>
                    <button
                      className="btn-small btn-delete"
                      onClick={() => handleDeleteQuestion(index)}
                    >
                      🗑️ Delete
                    </button>
                  </div>
                </div>
              ))}

              <button
                className="btn btn-primary btn-add-question"
                onClick={() => setMode("addQuestion")}
              >
                + Add Question
              </button>
            </div>

            <div className="builder-actions">
              <button
                className="btn btn-primary btn-large"
                onClick={() => handleSubmitQuiz(false)}
                disabled={saving || questions.length < 3}
              >
                {saving
                  ? "Saving..."
                  : quizId
                  ? "Update Quiz"
                  : "Save as Draft"}
              </button>
              <button
                className="btn btn-success btn-large"
                onClick={() => handleSubmitQuiz(true)}
                disabled={saving || questions.length < 3}
              >
                {saving ? "Publishing..." : "Publish Quiz"}
              </button>
            </div>
          </div>
        )}

        {mode === "addQuestion" && (
          <QuestionForm
            questionNumber={questions.length + 1}
            totalQuestions={questions.length}
            onSave={handleSaveQuestion}
            onCancel={() => setMode("edit")}
          />
        )}

        {editingQuestionIndex !== null && mode === "edit" && (
          <QuestionForm
            question={questions[editingQuestionIndex]}
            questionNumber={editingQuestionIndex + 1}
            totalQuestions={questions.length}
            onSave={handleSaveQuestion}
            onDelete={handleDeleteQuestion}
            onCancel={() => {
              setEditingQuestionIndex(null);
              setMode("edit");
            }}
          />
        )}
      </div>
    </div>
  );
};

export default QuizBuilder;
