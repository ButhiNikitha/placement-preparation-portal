import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function SubmissionHistory() {
  const navigate = useNavigate();

  const [submissions, setSubmissions] = useState([]);
  const [problems, setProblems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCode, setSelectedCode] = useState(null);

  // =========================================
  // Load Submission History
  // =========================================
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    const token = localStorage.getItem("token");

    if (!storedUser || !token) {
      navigate("/login");
      return;
    }

    let user;

    try {
      user = JSON.parse(storedUser);
    } catch (error) {
      console.error("Invalid user data:", error);

      localStorage.removeItem("user");
      localStorage.removeItem("token");

      navigate("/login");
      return;
    }

    const loadData = async () => {
      try {
        // =====================================
        // Get Coding Problems
        // =====================================
        const problemsResponse = await fetch(
          "http://localhost:8080/api/coding/problems"
        );

        if (problemsResponse.ok) {
          const problemsData = await problemsResponse.json();
          setProblems(problemsData);
        }

        // =====================================
        // Get User Submissions
        // =====================================
        const submissionsResponse = await fetch(
          `http://localhost:8080/api/coding/submissions/user/${user.id}`,
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        // Session expired
        if (
          submissionsResponse.status === 401 ||
          submissionsResponse.status === 403
        ) {
          localStorage.removeItem("user");
          localStorage.removeItem("token");

          window.alert(
            "Your session has expired. Please login again."
          );

          navigate("/login");
          return;
        }

        if (!submissionsResponse.ok) {
          throw new Error(
            "Failed to fetch submission history"
          );
        }

        const submissionsData =
          await submissionsResponse.json();

        setSubmissions(submissionsData);
      } catch (error) {
        console.error(
          "Error loading submission history:",
          error
        );
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [navigate]);

  // =========================================
  // Find Problem Name
  // =========================================
  const getProblemName = (problemId) => {
    const problem = problems.find(
      (item) => item.id === problemId
    );

    if (!problem) {
      return `Problem #${problemId}`;
    }

    return (
      problem.title ||
      problem.name ||
      problem.problemTitle ||
      `Problem #${problemId}`
    );
  };

  // =========================================
  // Format Date
  // =========================================
  const formatDate = (submission) => {
    const dateValue =
      submission.submittedAt ||
      submission.createdAt ||
      submission.date ||
      submission.createdDate;

    if (!dateValue) {
      return "—";
    }

    const date = new Date(dateValue);

    if (Number.isNaN(date.getTime())) {
      return String(dateValue);
    }

    return date.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  };

  // =========================================
  // View Code
  // =========================================
  const handleViewCode = (submission) => {
    setSelectedCode(submission.code || "");
  };

  // =========================================
  // Loading
  // =========================================
  if (loading) {
    return (
      <div className="submission-history-page">
        <div className="submission-history-container">
          <div className="submission-loading">
            Loading your submission history...
          </div>
        </div>
      </div>
    );
  }

  // =========================================
  // Page
  // =========================================
  return (
    <div className="submission-history-page">

      <div className="submission-history-container">

        {/* =====================================
            HEADER
        ===================================== */}
        <header className="submission-history-header">

          <div>
            <span className="submission-history-icon">
              💻
            </span>

            <h1>Coding Submission History</h1>

            <p>
              View your previous coding problem
              submissions and results.
            </p>
          </div>

        </header>

        {/* =====================================
            ACTION BUTTONS
        ===================================== */}
        <div className="submission-history-actions">

          <button
            className="submission-outline-button"
            onClick={() => navigate("/coding")}
          >
            💻 Coding Practice
          </button>

          <button
            className="submission-outline-button"
            onClick={() => navigate("/dashboard")}
          >
            ← Dashboard
          </button>

          <button
            className="submission-logout-button"
            onClick={() => {
              localStorage.removeItem("user");
              localStorage.removeItem("token");

              navigate("/login");
            }}
          >
            Logout
          </button>

        </div>

        {/* =====================================
            SUBMISSION SECTION
        ===================================== */}
        <section className="submission-section">

          <div className="submission-section-header">
            <h2>My Submissions</h2>

            <span className="submission-count">
              {submissions.length} submission
              {submissions.length !== 1 ? "s" : ""}
            </span>
          </div>

          {/* ===================================
              EMPTY STATE
          =================================== */}
          {submissions.length === 0 ? (
            <div className="submission-empty">

              <div className="submission-empty-icon">
                📝
              </div>

              <h3>No submissions yet</h3>

              <p>
                Start solving coding problems to see
                your submission history here.
              </p>

              <button
                className="submission-primary-button"
                onClick={() => navigate("/coding")}
              >
                Start Coding
              </button>

            </div>
          ) : (

            /* ===================================
               SUBMISSION TABLE
            =================================== */
            <div className="submission-table-wrapper">

              <table className="submission-table">

                <thead>
                  <tr>
                    <th>#</th>
                    <th>Problem</th>
                    <th>Status</th>
                    <th>Result</th>
                    <th>Date</th>
                    <th>Code</th>
                  </tr>
                </thead>

                <tbody>

                  {submissions.map(
                    (submission, index) => {

                      const isAccepted =
                        submission.result === "Accepted";

                      return (
                        <tr key={submission.id || index}>

                          <td>
                            {index + 1}
                          </td>

                          <td>
                            <strong>
                              {getProblemName(
                                submission.problemId
                              )}
                            </strong>
                          </td>

                          <td>
                            <span className="submission-status">
                              Submitted
                            </span>
                          </td>

                          <td>

                            <span
                              className={
                                isAccepted
                                  ? "submission-result accepted-result"
                                  : "submission-result wrong-result"
                              }
                            >
                              {isAccepted
                                ? "✅ Accepted"
                                : "❌ Wrong Answer"}
                            </span>

                          </td>

                          <td>
                            {formatDate(submission)}
                          </td>

                          <td>

                            <button
                              className="view-code-button"
                              onClick={() =>
                                handleViewCode(
                                  submission
                                )
                              }
                            >
                              View Code
                            </button>

                          </td>

                        </tr>
                      );
                    }
                  )}

                </tbody>

              </table>

            </div>
          )}

        </section>

      </div>

      {/* =======================================
          CODE MODAL
      ======================================= */}
      {selectedCode !== null && (

        <div
          className="submission-modal-overlay"
          onClick={() => setSelectedCode(null)}
        >

          <div
            className="submission-modal"
            onClick={(event) =>
              event.stopPropagation()
            }
          >

            <div className="submission-modal-header">

              <h2>Submitted Code</h2>

              <button
                className="submission-modal-close"
                onClick={() =>
                  setSelectedCode(null)
                }
              >
                ×
              </button>

            </div>

            <pre className="submission-code">
              {selectedCode || "No code available."}
            </pre>

          </div>

        </div>

      )}

    </div>
  );
}

export default SubmissionHistory;