import { useEffect, useState } from "react";
import apiService from "../../services/apiService";

const MyQuizzes = ({ onSelectQuiz, onCreateNew }) => {
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all"); // all, drafts, published
  const [error, setError] = useState("");

  useEffect(() => {
    loadMyQuizzes();
  }, []);

  const loadMyQuizzes = async () => {
    try {
      setLoading(true);
      const data = await apiService.getMyQuizzes();
      setQuizzes(data);
    } catch (error) {
      setError("Failed to load your quizzes: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handlePublish = async (quizId) => {
    try {
      await apiService.publishQuiz(quizId);
      loadMyQuizzes();
    } catch (error) {
      setError("Failed to publish quiz: " + error.message);
    }
  };

  const handleUnpublish = async (quizId) => {
    try {
      await apiService.unpublishQuiz(quizId);
      loadMyQuizzes();
    } catch (error) {
      setError("Failed to unpublish quiz: " + error.message);
    }
  };

  const handleDelete = async (quizId) => {
    if (window.confirm("Are you sure you want to delete this quiz?")) {
      try {
        await apiService.deleteQuiz(quizId);
        loadMyQuizzes();
      } catch (error) {
        setError("Failed to delete quiz: " + error.message);
      }
    }
  };

  const filteredQuizzes = quizzes.filter((quiz) => {
    if (filter === "drafts") return quiz.isDraft;
    if (filter === "published") return quiz.isPublished;
    return true;
  });

  if (loading) {
    return <div className="my-quizzes-loading">Loading your quizzes...</div>;
  }

  return (
    <div className="my-quizzes">
      <div className="my-quizzes-header">
        <h2>📚 My Quizzes</h2>
        <button className="btn btn-primary" onClick={onCreateNew}>
          ➕ Create New Quiz
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="quiz-filter-tabs">
        <button
          className={`tab-btn ${filter === "all" ? "active" : ""}`}
          onClick={() => setFilter("all")}
        >
          All ({quizzes.length})
        </button>
        <button
          className={`tab-btn ${filter === "drafts" ? "active" : ""}`}
          onClick={() => setFilter("drafts")}
        >
          Drafts ({quizzes.filter((q) => q.isDraft).length})
        </button>
        <button
          className={`tab-btn ${filter === "published" ? "active" : ""}`}
          onClick={() => setFilter("published")}
        >
          Published ({quizzes.filter((q) => q.isPublished).length})
        </button>
      </div>

      {filteredQuizzes.length === 0 ? (
        <div className="empty-state">
          <p>
            {filter === "drafts"
              ? "No draft quizzes yet. Create one to get started!"
              : filter === "published"
              ? "No published quizzes yet. Publish a quiz to share it!"
              : "You haven't created any quizzes yet!"}
          </p>
          <button className="btn btn-primary" onClick={onCreateNew}>
            Create Your First Quiz
          </button>
        </div>
      ) : (
        <div className="my-quizzes-list">
          {filteredQuizzes.map((quiz) => (
            <div key={quiz._id} className="my-quiz-card">
              <div className="quiz-card-header">
                <div>
                  <h3>{quiz.title}</h3>
                  <p className="quiz-description">{quiz.description}</p>
                </div>
                <div className="quiz-status">
                  {quiz.isDraft && (
                    <span className="badge badge-draft">Draft</span>
                  )}
                  {quiz.isPublished && (
                    <span className="badge badge-published">Published</span>
                  )}
                </div>
              </div>

              <div className="quiz-meta">
                <span className="badge badge-category">{quiz.category}</span>
                <span
                  className={`badge badge-difficulty badge-${quiz.difficulty.toLowerCase()}`}
                >
                  {quiz.difficulty}
                </span>
                <span className="badge badge-questions">
                  {quiz.totalQuestions} Questions
                </span>
                {quiz.attempts > 0 && (
                  <span className="badge badge-attempts">
                    {quiz.attempts} attempts
                  </span>
                )}
              </div>

              <div className="quiz-date">
                Created: {new Date(quiz.createdAt).toLocaleDateString()}
              </div>

              <div className="quiz-card-actions">
                <button
                  className="btn btn-secondary"
                  onClick={() => onSelectQuiz(quiz._id)}
                >
                  ✏️ Edit
                </button>

                {quiz.isDraft ? (
                  <button
                    className="btn btn-success"
                    onClick={() => handlePublish(quiz._id)}
                  >
                    📤 Publish
                  </button>
                ) : (
                  <button
                    className="btn btn-secondary"
                    onClick={() => handleUnpublish(quiz._id)}
                  >
                    📥 Unpublish
                  </button>
                )}

                <button
                  className="btn btn-danger"
                  onClick={() => handleDelete(quiz._id)}
                >
                  🗑️ Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyQuizzes;
