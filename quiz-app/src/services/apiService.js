const API_BASE_URL = "http://localhost:5000/api";

class APIService {
  constructor() {
    this.token = localStorage.getItem("token");
  }

  setToken(token) {
    this.token = token;
    localStorage.setItem("token", token);
  }

  getHeaders() {
    return {
      "Content-Type": "application/json",
      ...(this.token && { Authorization: `Bearer ${this.token}` }),
    };
  }

  async request(endpoint, options = {}) {
    const url = `${API_BASE_URL}${endpoint}`;
    try {
      const response = await fetch(url, {
        ...options,
        headers: this.getHeaders(),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "API Error");
      }

      return await response.json();
    } catch (error) {
      console.error("API Error:", error);
      throw error;
    }
  }

  // User APIs
  async register(name, email, password, confirmPassword) {
    return this.request("/users/register", {
      method: "POST",
      body: JSON.stringify({ name, email, password, confirmPassword }),
    });
  }

  async login(email, password) {
    return this.request("/users/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });
  }

  async getProfile() {
    return this.request("/users/profile");
  }

  async getLeaderboard() {
    return this.request("/users/leaderboard");
  }

  // Quiz APIs
  async getQuizzes(category = null, difficulty = null) {
    let endpoint = "/quizzes";
    const params = new URLSearchParams();
    if (category) params.append("category", category);
    if (difficulty) params.append("difficulty", difficulty);

    if (params.toString()) {
      endpoint += `?${params.toString()}`;
    }

    return this.request(endpoint);
  }

  async getQuiz(quizId) {
    return this.request(`/quizzes/${quizId}`);
  }

  async getMyQuizzes() {
    return this.request("/quizzes/my-quizzes");
  }

  async createQuiz(quizData) {
    return this.request("/quizzes", {
      method: "POST",
      body: JSON.stringify(quizData),
    });
  }

  async updateQuiz(quizId, quizData) {
    return this.request(`/quizzes/${quizId}`, {
      method: "PUT",
      body: JSON.stringify(quizData),
    });
  }

  async publishQuiz(quizId) {
    return this.request(`/quizzes/${quizId}/publish`, {
      method: "PATCH",
    });
  }

  async unpublishQuiz(quizId) {
    return this.request(`/quizzes/${quizId}/unpublish`, {
      method: "PATCH",
    });
  }

  async deleteQuiz(quizId) {
    return this.request(`/quizzes/${quizId}`, {
      method: "DELETE",
    });
  }

  // Score APIs
  async submitScore(quizId, score, totalQuestions, answers, timeSpent) {
    return this.request("/scores", {
      method: "POST",
      body: JSON.stringify({
        quizId,
        score,
        totalQuestions,
        answers,
        timeSpent,
      }),
    });
  }

  async getUserScores(userId) {
    return this.request(`/scores/user/${userId}`);
  }

  async getQuizLeaderboard(quizId) {
    return this.request(`/scores/quiz/${quizId}/leaderboard`);
  }

  async getUserStats(userId) {
    return this.request(`/scores/stats/user/${userId}`);
  }

  logout() {
    localStorage.removeItem("token");
    this.token = null;
  }
}

export default new APIService();
