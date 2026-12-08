import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function MockTest() {
  const navigate = useNavigate();

  const [questions, setQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});

  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  const [saveStatus, setSaveStatus] = useState("idle");
  const [message, setMessage] = useState("");

  const selectedAnswer = answers[currentQuestion] || "";

  // =========================================
  // LOAD MOCK TEST QUESTIONS
  // =========================================
  useEffect(() => {
    const loadQuestions = async () => {
      try {
        const response = await fetch(
          "http://localhost:8080/api/mock-test/questions"
        );

        if (!response.ok) {
          throw new Error("Failed to load mock test questions");
        }

        const data = await response.json();
        setQuestions(data);

      } catch (error) {
        console.error("Error loading mock test:", error);

        setLoadError(
          "Could not load mock test questions. Please try again."
        );

      } finally {
        setLoading(false);
      }
    };

    loadQuestions();
  }, []);

  // =========================================
  // SELECT ANSWER
  // =========================================
  const handleAnswer = (answer) => {
    setMessage("");

    setAnswers((previous) => ({
      ...previous,
      [currentQuestion]: answer,
    }));
  };

  // =========================================
  // NEXT QUESTION
  // =========================================
  const handleNext = () => {
    if (!selectedAnswer) {
      setMessage("Please select an answer before continuing.");
      return;
    }

    setMessage("");

    setCurrentQuestion((index) =>
      Math.min(index + 1, questions.length - 1)
    );
  };

  // =========================================
  // PREVIOUS QUESTION
  // =========================================
  const handlePrevious = () => {
    setMessage("");

    setCurrentQuestion((index) =>
      Math.max(index - 1, 0)
    );
  };

  // =========================================
  // SAVE RESULT
  // =========================================
  const saveResult = async (finalScore) => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    setSaveStatus("saving");

    try {
      const response = await fetch(
        "http://localhost:8080/api/results",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },

          // User ID is taken from JWT by the backend.
          body: JSON.stringify({
            testType: "Mock Test",
            score: finalScore,
            totalQuestions: questions.length,
          }),
        }
      );

      // Session expired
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
        throw new Error("Failed to save mock test result");
      }

      setSaveStatus("saved");

    } catch (error) {
      console.error("Error saving mock test result:", error);
      setSaveStatus("failed");
    }
  };

  // =========================================
  // SUBMIT TEST
  // =========================================
  const handleSubmit = async () => {
    if (!selectedAnswer) {
      setMessage(
        "Please answer the current question before submitting."
      );
      return;
    }

    let calculatedScore = 0;

    questions.forEach((question, index) => {
      if (answers[index] === question.correctAnswer) {
        calculatedScore++;
      }
    });

    setScore(calculatedScore);
    setSubmitted(true);

    await saveResult(calculatedScore);
  };

  // =========================================
  // RESTART TEST
  // =========================================
  const handleRestart = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setScore(0);
    setSubmitted(false);
    setSaveStatus("idle");
    setMessage("");
  };

  // =========================================
  // LOADING
  // =========================================
  if (loading) {
    return (
      <div className="mock-test-page">
        <div className="mock-test-container">

          <div className="mock-test-loading">
            <div className="mock-test-spinner"></div>

            <p>Loading mock test questions...</p>
          </div>

        </div>
      </div>
    );
  }

  // =========================================
  // ERROR
  // =========================================
  if (loadError) {
    return (
      <div className="mock-test-page">
        <div className="mock-test-container">

          <div className="mock-test-message-card">

            <div className="mock-test-message-icon">
              ⚠️
            </div>

            <h1>Mock Test</h1>

            <p className="mock-test-error">
              {loadError}
            </p>

            <div className="mock-test-action-buttons">

              <button
                className="mock-test-primary-button"
                onClick={() => window.location.reload()}
              >
                Retry
              </button>

              <button
                className="mock-test-outline-button"
                onClick={() => navigate("/dashboard")}
              >
                ← Dashboard
              </button>

            </div>

          </div>

        </div>
      </div>
    );
  }

  // =========================================
  // EMPTY
  // =========================================
  if (questions.length === 0) {
    return (
      <div className="mock-test-page">
        <div className="mock-test-container">

          <div className="mock-test-message-card">

            <div className="mock-test-message-icon">
              📝
            </div>

            <h1>Mock Test</h1>

            <p>
              No mock test questions are available yet.
            </p>

            <button
              className="mock-test-primary-button"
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
  // RESULT PAGE
  // =========================================
  if (submitted) {
    const percentage = Math.round(
      (score / questions.length) * 100
    );

    let verdict = "Keep practising. You will improve.";

    if (percentage >= 80) {
      verdict = "Excellent work! 🎉";
    } else if (percentage >= 60) {
      verdict = "Good job. A little more practice will help.";
    }

    return (
      <div className="mock-test-page">
        <div className="mock-test-container">

          <div className="mock-test-result-card">

            <div className="mock-test-result-icon">
              {percentage >= 60 ? "🎉" : "💪"}
            </div>

            <h1>Mock Test Completed</h1>

            <p className="mock-test-verdict">
              {verdict}
            </p>

            <div className="mock-test-result-score">
              {score}
              <span> / {questions.length}</span>
            </div>

            <div className="mock-test-result-percentage">
              {percentage}%
            </div>

            <div className="mock-test-result-bar">
              <div
                className="mock-test-result-bar-fill"
                style={{ width: `${percentage}%` }}
              ></div>
            </div>

            {/* Save Status */}

            {saveStatus === "saving" && (
              <div className="mock-test-save-message">
                Saving your result...
              </div>
            )}

            {saveStatus === "saved" && (
              <div className="mock-test-save-message mock-test-save-success">
                ✅ Your result has been saved.
              </div>
            )}

            {saveStatus === "failed" && (
              <div className="mock-test-save-message mock-test-save-error">
                ❌ Your result could not be saved.

                <button
                  type="button"
                  className="mock-test-save-again"
                  onClick={() => saveResult(score)}
                >
                  Try saving again
                </button>
              </div>
            )}

            {/* Result Actions */}

            <div className="mock-test-result-actions">

              <button
                className="mock-test-primary-button"
                onClick={handleRestart}
              >
                Try Again
              </button>

              <button
                className="mock-test-outline-button"
                onClick={() => navigate("/progress")}
              >
                View Progress
              </button>

              <button
                className="mock-test-outline-button"
                onClick={() => navigate("/dashboard")}
              >
                Dashboard
              </button>

            </div>

          </div>

        </div>
      </div>
    );
  }

  // =========================================
  // CURRENT QUESTION
  // =========================================
  const question = questions[currentQuestion];

  const options = [
    question.optionA,
    question.optionB,
    question.optionC,
    question.optionD,
  ].filter(
    (option) =>
      option !== null &&
      option !== undefined &&
      option !== ""
  );

  const progress = Math.round(
    ((currentQuestion + 1) / questions.length) * 100
  );

  const isLast =
    currentQuestion === questions.length - 1;

  // =========================================
  // MAIN MOCK TEST UI
  // =========================================
  return (
    <div className="mock-test-page">

      <div className="mock-test-container">

        {/* HEADER */}

        <header className="mock-test-header">

          <div className="mock-test-title-area">

            <div className="mock-test-title-icon">
              📝
            </div>

            <div>
              <h1>Mock Test</h1>

              <p>
                Test yourself under placement-style conditions.
              </p>
            </div>

          </div>

          <button
            className="mock-test-outline-button"
            onClick={() => navigate("/dashboard")}
          >
            ← Dashboard
          </button>

        </header>

        {/* PROGRESS */}

        <section className="mock-test-progress-card">

          <div className="mock-test-progress-top">

            <span>
              Question {currentQuestion + 1} of{" "}
              {questions.length}
            </span>

            <strong>{progress}%</strong>

          </div>

          <div className="mock-test-progress-track">

            <div
              className="mock-test-progress-fill"
              style={{ width: `${progress}%` }}
            ></div>

          </div>

        </section>

        {/* QUESTION */}

        <section className="mock-test-question-card">

          <div className="mock-test-question-meta">

            <span className="mock-test-question-number">
              Question {currentQuestion + 1}
            </span>

            {question.category && (
              <span className="mock-test-category">
                {question.category}
              </span>
            )}

          </div>

          <h2>{question.question}</h2>

          {/* OPTIONS */}

          <div className="mock-test-options">

            {options.map((option, index) => {
              const isSelected = selectedAnswer === option;

              return (
                <button
                  key={index}
                  type="button"
                  className={
                    isSelected
                      ? "mock-test-option selected"
                      : "mock-test-option"
                  }
                  onClick={() => handleAnswer(option)}
                >

                  <span className="mock-test-option-letter">
                    {String.fromCharCode(65 + index)}
                  </span>

                  <span className="mock-test-option-text">
                    {option}
                  </span>

                  {isSelected && (
                    <span className="mock-test-option-check">
                      ✓
                    </span>
                  )}

                </button>
              );
            })}

          </div>

          {/* WARNING */}

          {message && (
            <div className="mock-test-warning">
              ⚠️ {message}
            </div>
          )}

          {/* NAVIGATION */}

          <div className="mock-test-navigation">

            <button
              className="mock-test-outline-button"
              onClick={handlePrevious}
              disabled={currentQuestion === 0}
            >
              ← Previous
            </button>

            {isLast ? (
              <button
                className="mock-test-primary-button"
                onClick={handleSubmit}
              >
                Submit Test ✓
              </button>
            ) : (
              <button
                className="mock-test-primary-button"
                onClick={handleNext}
              >
                Next →
              </button>
            )}

          </div>

        </section>

      </div>

    </div>
  );
}

export default MockTest;