import { useEffect, useState } from "react";
import apiService from "../../services/apiService";

const UserDashboard = ({ user }) => {
  const [stats, setStats] = useState(null);
  const [scores, setScores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("overview");

  useEffect(() => {
    fetchUserData();
  }, [user]);

  const fetchUserData = async () => {
    try {
      setLoading(true);
      // فرض می‌کنیم که از localStorage user id را دریافت کنیم
      const storedUser = localStorage.getItem("user");
      if (storedUser) {
        const userData = JSON.parse(storedUser);
        const statsData = await apiService.getUserStats(userData.id);
        setStats(statsData);

        const scoresData = await apiService.getUserScores(userData.id);
        setScores(scoresData);
      }
    } catch (error) {
      console.error("Error fetching user data:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="dashboard-loading">Loading your data...</div>;
  }

  return (
    <div className="user-dashboard">
      <div className="dashboard-header">
        <h1>📊 Your Dashboard</h1>
        <div className="dashboard-tabs">
          <button
            className={`tab-btn ${activeTab === "overview" ? "active" : ""}`}
            onClick={() => setActiveTab("overview")}
          >
            Overview
          </button>
          <button
            className={`tab-btn ${activeTab === "history" ? "active" : ""}`}
            onClick={() => setActiveTab("history")}
          >
            History
          </button>
          <button
            className={`tab-btn ${activeTab === "stats" ? "active" : ""}`}
            onClick={() => setActiveTab("stats")}
          >
            Statistics
          </button>
        </div>
      </div>

      {activeTab === "overview" && (
        <div className="dashboard-content overview">
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-value">{stats?.totalQuizzesTaken || 0}</div>
              <div className="stat-label">Quizzes Taken</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{stats?.averageScore || 0}%</div>
              <div className="stat-label">Average Score</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{stats?.bestScore || 0}%</div>
              <div className="stat-label">Best Score</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">
                {Math.floor((stats?.totalTimeSpent || 0) / 60)}m
              </div>
              <div className="stat-label">Total Time</div>
            </div>
          </div>

          <div className="progress-section">
            <h3>🎯 Overall Progress</h3>
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: `${stats?.averageScore || 0}%` }}
              ></div>
            </div>
            <p>{stats?.averageScore || 0}% completion</p>
          </div>
        </div>
      )}

      {activeTab === "history" && (
        <div className="dashboard-content history">
          <h3>📋 Quiz History</h3>
          {scores.length > 0 ? (
            <div className="history-list">
              {scores.map((score, index) => (
                <div key={index} className="history-item">
                  <div className="history-info">
                    <strong>{score.quizId?.title || "Quiz"}</strong>
                    <span className="history-date">
                      {new Date(score.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <div
                    className={`history-score ${
                      score.percentage >= 70 ? "high" : "low"
                    }`}
                  >
                    {score.percentage}%
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="empty-state">No quizzes taken yet</p>
          )}
        </div>
      )}

      {activeTab === "stats" && (
        <div className="dashboard-content stats">
          <h3>📈 Detailed Statistics</h3>
          <div className="stats-details">
            <div className="stat-detail-row">
              <span>Total Quizzes:</span>
              <strong>{stats?.totalQuizzesTaken || 0}</strong>
            </div>
            <div className="stat-detail-row">
              <span>Average Score:</span>
              <strong>{stats?.averageScore || 0}%</strong>
            </div>
            <div className="stat-detail-row">
              <span>Best Score:</span>
              <strong>{stats?.bestScore || 0}%</strong>
            </div>
            <div className="stat-detail-row">
              <span>Total Time Spent:</span>
              <strong>
                {Math.floor((stats?.totalTimeSpent || 0) / 60)} minutes
              </strong>
            </div>
            <div className="stat-detail-row">
              <span>Success Rate:</span>
              <strong>
                {stats?.averageScore >= 70 ? "✅ Great!" : "🔄 Keep Trying!"}
              </strong>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserDashboard;
