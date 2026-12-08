
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Progress() {
  const navigate = useNavigate();
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    const token = localStorage.getItem("token");

    if (!storedUser || !token) {
      setLoading(false);
      return;
    }

    let user;

    try {
      user = JSON.parse(storedUser);
    } catch (error) {
      localStorage.removeItem("user");
      localStorage.removeItem("token");
      setLoading(false);
      return;
    }

    const loadProgress = async () => {
      try {
        const response = await fetch(
          `http://localhost:8080/api/results/user/${user.id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (response.status === 401 || response.status === 403) {
          localStorage.removeItem("user");
          localStorage.removeItem("token");
          navigate("/login");
          return;
        }

        if (!response.ok) {
          throw new Error("Failed to load progress");
        }

        const data = await response.json();
        setResults(data);

      } catch (error) {
        console.error("Progress error:", error);
      } finally {
        setLoading(false);
      }
    };

    loadProgress();
  }, [navigate]);

  const storedUser = localStorage.getItem("user");
  let user = null;

  try {
    user = storedUser ? JSON.parse(storedUser) : null;
  } catch {
    user = null;
  }

  const totalTests = results.length;

  const percentageFor = (result) =>
    result.totalQuestions > 0
      ? Math.round((result.score / result.totalQuestions) * 100)
      : 0;

  const bestPercentage =
    results.length > 0
      ? Math.max(...results.map(percentageFor))
      : 0;

  const averageScore =
    results.length > 0
      ? Math.round(
          results.reduce(
            (total, result) => total + percentageFor(result),
            0
          ) / results.length
        )
      : 0;

  const totalQuestions = results.reduce(
    (total, result) => total + (result.totalQuestions || 0),
    0
  );

  const correctAnswers = results.reduce(
    (total, result) => total + (result.score || 0),
    0
  );

  const formatDate = (value) => {
    if (!value) return "—";
    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return String(value);

    return date.toLocaleDateString("en-IN");
  };

  if (loading) {
    return (
      <div className="progress-page">
        <div className="progress-container">
          <div className="progress-loading">
            <div className="progress-spinner"></div>
            <p>Loading your progress...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="progress-page">
        <div className="progress-container">
          <div className="progress-login-card">
            <h1>🔒 Login Required</h1>
            <p>Please login to view your progress.</p>
            <button
              className="progress-primary-button"
              onClick={() => navigate("/login")}
            >
              Go to Login
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="progress-page">
      <div className="progress-container">

        <header className="progress-header">
          <div className="progress-header-icon">📊</div>
          <div>
            <h1>My Progress</h1>
            <p>Track your placement preparation performance.</p>
          </div>
        </header>

        <div className="progress-actions">
          <button
            className="progress-outline-button"
            onClick={() => navigate("/dashboard")}
          >
            ← Dashboard
          </button>

          <button
            className="progress-primary-button"
            onClick={() => navigate("/aptitude")}
          >
            🧠 Practice Aptitude
          </button>

          <button
            className="progress-primary-button"
            onClick={() => navigate("/mock-test")}
          >
            📝 Take Mock Test
          </button>
        </div>

        <section className="progress-stats">

          <div className="progress-stat-card">
            <div className="progress-stat-icon">📝</div>
            <div>
              <span className="progress-stat-label">Total Tests</span>
              <strong>{totalTests}</strong>
            </div>
          </div>

          <div className="progress-stat-card">
            <div className="progress-stat-icon">🏆</div>
            <div>
              <span className="progress-stat-label">Best Score</span>
              <strong>{bestPercentage}%</strong>
            </div>
          </div>

          <div className="progress-stat-card">
            <div className="progress-stat-icon">📈</div>
            <div>
              <span className="progress-stat-label">Average Score</span>
              <strong>{averageScore}%</strong>
            </div>
          </div>

          <div className="progress-stat-card">
            <div className="progress-stat-icon">✅</div>
            <div>
              <span className="progress-stat-label">Correct Answers</span>
              <strong>{correctAnswers}</strong>
              <small>of {totalQuestions}</small>
            </div>
          </div>

        </section>

        <section className="performance-overview">
          <div className="performance-card">

            <div className="performance-card-header">
              <div>
                <h2>Overall Performance</h2>
                <p>Your average performance across completed tests.</p>
              </div>
              <div className="performance-percentage">
                {averageScore}%
              </div>
            </div>

            <div className="progress-bar-background">
              <div
                className="progress-bar-fill"
                style={{ width: `${averageScore}%` }}
              ></div>
            </div>

            <div className="performance-footer">
              <span>Tests completed: {totalTests}</span>
              <span>Best score: {bestPercentage}%</span>
            </div>

          </div>
        </section>

        <section className="results-section">

          <div className="results-header">
            <div>
              <h2>Test History</h2>
              <p>Review your previous test performance.</p>
            </div>

            <span className="results-count">
              {totalTests} tests
            </span>
          </div>

          {results.length === 0 ? (
            <div className="no-results">
              <div className="no-results-icon">📝</div>
              <h3>No test results yet</h3>
              <p>Complete an aptitude or mock test to see your history.</p>

              <div className="no-results-actions">
                <button
                  className="progress-primary-button"
                  onClick={() => navigate("/aptitude")}
                >
                  Start Aptitude
                </button>

                <button
                  className="progress-outline-button"
                  onClick={() => navigate("/mock-test")}
                >
                  Take Mock Test
                </button>
              </div>
            </div>
          ) : (
            <div className="progress-table-container">
              <table className="progress-table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Test</th>
                    <th>Score</th>
                    <th>Percentage</th>
                    <th>Date</th>
                  </tr>
                </thead>

                <tbody>
                  {results.map((result, index) => {
                    const percentage = percentageFor(result);

                    return (
                      <tr key={result.id || index}>
                        <td>
                          <span className="test-number">
                            {index + 1}
                          </span>
                        </td>

                        <td>
                          <strong>
                            {result.testType || "Test"}
                          </strong>
                        </td>

                        <td>
                          <span className="score-text">
                            {result.score} / {result.totalQuestions}
                          </span>
                        </td>

                        <td>
                          <span
                            className={`score-badge ${
                              percentage >= 80
                                ? "score-excellent"
                                : percentage >= 60
                                ? "score-good"
                                : "score-needs-improvement"
                            }`}
                          >
                            {percentage}%
                          </span>
                        </td>

                        <td>{formatDate(result.testDate)}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

        </section>
      </div>
    </div>
  );
}

export default Progress;
