import { useEffect, useState } from "react";
import apiService from "../../services/apiService";

const QuizBrowser = ({ onSelectQuiz }) => {
  const [quizzes, setQuizzes] = useState([]);
  const [filteredQuizzes, setFilteredQuizzes] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedDifficulty, setSelectedDifficulty] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchQuizzes();
  }, []);

  useEffect(() => {
    filterQuizzes();
  }, [quizzes, selectedCategory, selectedDifficulty, searchTerm]);

  const fetchQuizzes = async () => {
    try {
      setLoading(true);
      const data = await apiService.getQuizzes();
      setQuizzes(data);
    } catch (error) {
      console.error("Error fetching quizzes:", error);
    } finally {
      setLoading(false);
    }
  };

  const filterQuizzes = () => {
    let filtered = quizzes;

    if (selectedCategory !== "All") {
      filtered = filtered.filter((q) => q.category === selectedCategory);
    }

    if (selectedDifficulty !== "All") {
      filtered = filtered.filter((q) => q.difficulty === selectedDifficulty);
    }

    if (searchTerm) {
      filtered = filtered.filter((q) =>
        q.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredQuizzes(filtered);
  };

  const categories = [
    "All",
    "JavaScript",
    "React",
    "HTML/CSS",
    "General",
    "Advanced",
  ];
  const difficulties = ["All", "Easy", "Medium", "Hard"];

  if (loading) {
    return <div className="quiz-browser-loading">Loading quizzes...</div>;
  }

  return (
    <div className="quiz-browser">
      <div className="quiz-browser-header">
        <h2>📚 Browse Quizzes</h2>
        <p>Found {filteredQuizzes.length} quizzes</p>
      </div>

      <div className="quiz-filters">
        <div className="filter-group">
          <input
            type="text"
            placeholder="🔍 Search quizzes..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="filter-group">
          <label>Category:</label>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="filter-select"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label>Difficulty:</label>
          <select
            value={selectedDifficulty}
            onChange={(e) => setSelectedDifficulty(e.target.value)}
            className="filter-select"
          >
            {difficulties.map((diff) => (
              <option key={diff} value={diff}>
                {diff}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="quizzes-list">
        {filteredQuizzes.length > 0 ? (
          filteredQuizzes.map((quiz) => (
            <div key={quiz._id} className="quiz-card-browser">
              <div className="quiz-card-content">
                <h3>{quiz.title}</h3>
                <p>{quiz.description}</p>
                <div className="quiz-meta">
                  <span className="badge badge-category">{quiz.category}</span>
                  <span
                    className={`badge badge-difficulty badge-${quiz.difficulty.toLowerCase()}`}
                  >
                    {quiz.difficulty}
                  </span>
                  <span className="badge badge-questions">
                    {quiz.totalQuestions} Q's
                  </span>
                  <span className="badge badge-attempts">
                    {quiz.attempts} attempts
                  </span>
                </div>
              </div>
              <button
                className="quiz-start-btn"
                onClick={() => onSelectQuiz(quiz._id)}
              >
                Start Quiz →
              </button>
            </div>
          ))
        ) : (
          <div className="empty-state">
            <p>No quizzes found matching your filters</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default QuizBrowser;
