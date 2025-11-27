import { useTheme } from "../../contexts/ThemeContext";
import { useAuth } from "../../hooks/useAuth";

const Navigation = ({ currentPage, onPageChange }) => {
  const { user, logout } = useAuth();
  const { isDarkMode, toggleTheme } = useTheme();

  return (
    <nav className="main-navigation">
      <div className="nav-container">
        <div className="nav-brand">
          <h1>🎓 Quiz Master</h1>
        </div>

        <div className="nav-menu">
          <button
            className={`nav-link ${currentPage === "browse" ? "active" : ""}`}
            onClick={() => onPageChange("browse")}
          >
            📚 Browse
          </button>
          <button
            className={`nav-link ${
              currentPage === "dashboard" ? "active" : ""
            }`}
            onClick={() => onPageChange("dashboard")}
          >
            📊 Dashboard
          </button>
          <button
            className={`nav-link ${
              currentPage === "leaderboard" ? "active" : ""
            }`}
            onClick={() => onPageChange("leaderboard")}
          >
            🏆 Leaderboard
          </button>
          <button
            className={`nav-link ${
              currentPage === "my-quizzes" ? "active" : ""
            }`}
            onClick={() => onPageChange("my-quizzes")}
          >
            ✏️ My Quizzes
          </button>
        </div>

        <div className="nav-actions">
          <button
            className="nav-theme-btn"
            onClick={toggleTheme}
            title="Toggle Theme"
          >
            {isDarkMode ? "☀️" : "🌙"}
          </button>
          <div className="nav-user-info">
            <span>{user?.name || "User"}</span>
          </div>
          <button className="nav-logout-btn" onClick={logout}>
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
