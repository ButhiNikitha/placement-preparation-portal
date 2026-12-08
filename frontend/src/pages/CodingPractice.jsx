import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function CodingPractice() {
  const navigate = useNavigate();

  const [problems, setProblems] = useState([]);
  const [selectedProblem, setSelectedProblem] = useState(null);

  const [loading, setLoading] = useState(true);
  const [code, setCode] = useState("");
  const [result, setResult] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // =========================================
  // Load Coding Problems
  // =========================================
  useEffect(() => {
    const loadProblems = async () => {
      try {
        const response = await fetch(
          "http://localhost:8080/api/coding/problems"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch coding problems");
        }

        const data = await response.json();

        setProblems(data);

        if (data.length > 0) {
          setSelectedProblem(data[0]);
        }
      } catch (error) {
        console.error(
          "Error fetching coding problems:",
          error
        );
      } finally {
        setLoading(false);
      }
    };

    loadProblems();
  }, []);

  // =========================================
  // Select Problem
  // =========================================
  const handleProblemSelect = (problem) => {
    setSelectedProblem(problem);
    setCode("");
    setResult("");
  };

  // =========================================
  // Logout
  // =========================================
  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");

    navigate("/login");
  };

  // =========================================
  // Submit Code
  // =========================================
  const handleSubmitCode = async () => {
    const storedUser = localStorage.getItem("user");
    const token = localStorage.getItem("token");

    if (!storedUser || !token) {
      window.alert("Please login before submitting code.");
      navigate("/login");
      return;
    }

    if (!selectedProblem) {
      window.alert("Please select a coding problem.");
      return;
    }

    if (!code.trim()) {
      window.alert("Please write some code before submitting.");
      return;
    }

    try {
      setSubmitting(true);
      setResult("");

      const response = await fetch(
        "http://localhost:8080/api/coding/submissions",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },

          body: JSON.stringify({
            problemId: selectedProblem.id,
            submittedCode: code,
            status: "Submitted",
          }),
        }
      );

      // =====================================
      // Session Expired
      // =====================================
      if (
        response.status === 401 ||
        response.status === 403
      ) {
        localStorage.removeItem("user");
        localStorage.removeItem("token");

        window.alert(
          "Your session has expired. Please login again."
        );

        navigate("/login");
        return;
      }

      if (!response.ok) {
        throw new Error("Submission failed");
      }

      const data = await response.json();

      console.log("Submission saved:", data);

      setResult(data.result || "Pending");

      if (data.result === "Accepted") {
        window.alert("Code Accepted! 🎉");
      } else {
        window.alert("Wrong Answer ❌");
      }
    } catch (error) {
      console.error("Submission error:", error);

      window.alert(
        "Could not submit code. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  // =========================================
  // Loading
  // =========================================
  if (loading) {
    return (
      <div className="coding-page">
        <div className="coding-container">
          <div className="coding-loading">
            <div className="loading-spinner"></div>
            <p>Loading coding problems...</p>
          </div>
        </div>
      </div>
    );
  }

  // =========================================
  // No Problems
  // =========================================
  if (problems.length === 0) {
    return (
      <div className="coding-page">
        <div className="coding-container">

          <div className="coding-empty">
            <div className="coding-empty-icon">
              💻
            </div>

            <h1>No Coding Problems</h1>

            <p>
              No coding problems are available yet.
            </p>

            <button
              className="coding-primary-button"
              onClick={() => navigate("/dashboard")}
            >
              ← Back to Dashboard
            </button>
          </div>

        </div>
      </div>
    );
  }

  // =========================================
  // Main UI
  // =========================================
  return (
    <div className="coding-page">

      <div className="coding-container">

        {/* =====================================
            PAGE HEADER
        ===================================== */}
        <header className="coding-header">

          <div className="coding-header-content">

            <div className="coding-header-icon">
              💻
            </div>

            <div>
              <h1>Coding Practice</h1>

              <p>
                Solve coding problems and improve
                your programming skills.
              </p>
            </div>

          </div>

          <div className="coding-header-actions">

            <button
              className="coding-outline-button"
              onClick={() =>
                navigate("/submission-history")
              }
            >
              📋 History
            </button>

            <button
              className="coding-outline-button"
              onClick={() => navigate("/dashboard")}
            >
              ← Dashboard
            </button>

            <button
              className="coding-logout-button"
              onClick={handleLogout}
            >
              Logout
            </button>

          </div>

        </header>

        {/* =====================================
            MAIN LAYOUT
        ===================================== */}
        <div className="coding-layout">

          {/* =================================
              PROBLEM LIST
          ================================= */}
          <aside className="problem-list">

            <div className="problem-list-header">
              <h2>Problems</h2>

              <span>
                {problems.length}
              </span>
            </div>

            <div className="problem-items">

              {problems.map((problem, index) => {

                const difficulty =
                  problem.difficulty || "Easy";

                return (
                  <button
                    key={problem.id}
                    className={`problem-item ${
                      selectedProblem?.id === problem.id
                        ? "active"
                        : ""
                    }`}
                    onClick={() =>
                      handleProblemSelect(problem)
                    }
                  >

                    <div className="problem-item-number">
                      {index + 1}
                    </div>

                    <div className="problem-item-content">

                      <strong>
                        {problem.title}
                      </strong>

                      <span
                        className={`difficulty ${difficulty.toLowerCase()}`}
                      >
                        {difficulty}
                      </span>

                    </div>

                  </button>
                );
              })}

            </div>
          </aside>

          {/* =================================
              PROBLEM DETAILS
          ================================= */}
          <main className="problem-details">

            {/* Problem header */}
            <div className="problem-header">

              <div>
                <span className="problem-number-label">
                  Problem #{selectedProblem.id}
                </span>

                <h1>
                  {selectedProblem.title}
                </h1>
              </div>

              <span
                className={`difficulty ${
                  (
                    selectedProblem.difficulty ||
                    "Easy"
                  ).toLowerCase()
                }`}
              >
                {selectedProblem.difficulty ||
                  "Easy"}
              </span>

            </div>

            {/* Description */}
            <section className="problem-description">

              <h2>📝 Description</h2>

              <p>
                {selectedProblem.description ||
                  "No description available."}
              </p>

            </section>

            {/* Example */}
            <section className="example-box">

              <h2>💡 Example</h2>

              <div className="example-block">
                <h3>Input</h3>

                <pre>
                  {selectedProblem.exampleInput ||
                    "No example input available."}
                </pre>
              </div>

              <div className="example-block">
                <h3>Output</h3>

                <pre>
                  {selectedProblem.exampleOutput ||
                    "No example output available."}
                </pre>
              </div>

            </section>

            {/* Code editor */}
            <section className="coding-editor">

              <div className="editor-header">

                <h2>💻 Write Your Code</h2>

                <span>
                  Java
                </span>

              </div>

              <textarea
                className="code-editor"
                placeholder="// Write your Java code here..."
                value={code}
                onChange={(event) =>
                  setCode(event.target.value)
                }
                spellCheck="false"
              />

              <div className="editor-actions">

                <button
                  className="coding-primary-button submit-code-button"
                  onClick={handleSubmitCode}
                  disabled={submitting}
                >
                  {submitting
                    ? "Submitting..."
                    : "▶ Submit Code"}
                </button>

                <button
                  className="coding-secondary-button"
                  onClick={() => setCode("")}
                  disabled={submitting}
                >
                  Clear Code
                </button>

              </div>

              {/* Result */}
              {result && (
                <div
                  className={`coding-result ${
                    result === "Accepted"
                      ? "coding-result-accepted"
                      : "coding-result-wrong"
                  }`}
                >

                  {result === "Accepted" ? (
                    <>
                      <div className="coding-result-icon">
                        ✅
                      </div>

                      <div>
                        <h3>Accepted!</h3>

                        <p>
                          Your solution passed the
                          current validation.
                        </p>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="coding-result-icon">
                        ❌
                      </div>

                      <div>
                        <h3>Wrong Answer</h3>

                        <p>
                          Your solution did not match
                          the expected solution pattern.
                          Try again!
                        </p>
                      </div>
                    </>
                  )}

                </div>
              )}

            </section>

            {/* Bottom actions */}
            <div className="coding-bottom-actions">

              <button
                className="coding-secondary-button"
                onClick={() =>
                  navigate("/submission-history")
                }
              >
                📋 View Submission History
              </button>

              <button
                className="coding-secondary-button"
                onClick={() =>
                  navigate("/dashboard")
                }
              >
                ← Back to Dashboard
              </button>

            </div>

          </main>

        </div>

      </div>
    </div>
  );
}

export default CodingPractice;