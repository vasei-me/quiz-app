import { useEffect, useState } from "react";
import apiService from "../../services/apiService";

const Leaderboard = () => {
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLeaderboard();
  }, []);

  const fetchLeaderboard = async () => {
    try {
      setLoading(true);
      const data = await apiService.getLeaderboard();
      setLeaderboard(data);
    } catch (error) {
      console.error("Error fetching leaderboard:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="leaderboard-loading">Loading leaderboard...</div>;
  }

  return (
    <div className="leaderboard-container">
      <div className="leaderboard-header">
        <h2>🏆 Top Performers</h2>
        <p>Best quiz players</p>
      </div>

      {leaderboard.length > 0 ? (
        <div className="leaderboard-table">
          <div className="leaderboard-row header">
            <div className="leaderboard-rank">Rank</div>
            <div className="leaderboard-name">Name</div>
            <div className="leaderboard-score">Avg Score</div>
            <div className="leaderboard-quizzes">Quizzes</div>
          </div>

          {leaderboard.map((user, index) => (
            <div
              key={user._id}
              className={`leaderboard-row ${
                index < 3 ? `medal medal-${index + 1}` : ""
              }`}
            >
              <div className="leaderboard-rank">
                {index === 0 && "🥇"}
                {index === 1 && "🥈"}
                {index === 2 && "🥉"}
                {index >= 3 && `#${index + 1}`}
              </div>
              <div className="leaderboard-name">{user.name}</div>
              <div className="leaderboard-score">
                <span className="score-badge">{user.averageScore}%</span>
              </div>
              <div className="leaderboard-quizzes">
                {user.totalQuizzesTaken}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <p>No leaderboard data available yet</p>
        </div>
      )}
    </div>
  );
};

export default Leaderboard;
