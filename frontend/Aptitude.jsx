import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Aptitude() {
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

  // =========================================
  // Load Aptitude Questions
  // =========================================
  useEffect(() => {
    const loadQuestions = async () => {
      try {
        const response = await fetch(
          "http://localhost:8080/api/aptitude/questions"
        );

        if (!response.ok) {
          throw new Error("Failed to load questions");
        }

        const data = await response.json();

        setQuestions(data);
      } catch (error) {
        console.error(
          "Error loading aptitude questions:",
          error
        );

        setLoadError(
          "Could not load aptitude questions. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };

    loadQuestions();
  }, []);

  // =========================================
  // Current Answer
  // =========================================
  const selectedAnswer =
    answers[currentQuestion] || "";

  // =========================================
  // Select Answer
  // =========================================
  const handleAnswer = (answer) => {
    setMessage("");

    setAnswers((previous) => ({
      ...previous,
      [currentQuestion]: answer,
    }));
  };

  // =========================================
  // Next Question
  // =========================================
  const handleNext = () => {
    if (!selectedAnswer) {
      setMessage(
        "Please select an answer before continuing."
      );
      return;
    }

    setMessage("");

    setCurrentQuestion((index) =>
      Math.min(index + 1, questions.length - 1)
    );
  };

  // =========================================
  // Previous Question
  // =========================================
  const handlePrevious = () => {
    setMessage("");

    setCurrentQuestion((index) =>
      Math.max(index - 1, 0)
    );
  };

  // =========================================
  // Save Result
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

          body: JSON.stringify({
            testType: "Aptitude Practice",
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
        throw new Error("Failed to save result");
      }

      setSaveStatus("saved");
    } catch (error) {
      console.error(
        "Error saving aptitude result:",
        error
      );

      setSaveStatus("failed");
    }
  };

  // =========================================
  // Submit Test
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
      if (
        answers[index] === question.correctAnswer
      ) {
        calculatedScore++;
      }
    });

    setScore(calculatedScore);
    setSubmitted(true);

    await saveResult(calculatedScore);
  };

  // =========================================
  // Restart Test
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
  // Loading
  // =========================================
  if (loading) {
    return (
      <div className="aptitude-page">
        <div className="aptitude-container">

          <div className="aptitude-loading">
            <div className="aptitude-spinner"></div>

            <p>
              Loading aptitude questions...
            </p>
          </div>

        </div>
      </div>
    );
  }

  // =========================================
  // Error
  // =========================================
  if (loadError) {
    return (
      <div className="aptitude-page">
        <div className="aptitude-container">

          <div className="aptitude-message-card">

            <div className="aptitude-message-icon">
              ⚠️
            </div>

            <h1>Aptitude Practice</h1>

            <p className="aptitude-error">
              {loadError}
            </p>

            <div className="aptitude-action-buttons">

              <button
                className="aptitude-primary-button"
                onClick={() =>
                  window.location.reload()
                }
              >
                Retry
              </button>

              <button
                className="aptitude-outline-button"
                onClick={() =>
                  navigate("/dashboard")
                }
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
  // No Questions
  // =========================================
  if (questions.length === 0) {
    return (
      <div className="aptitude-page">
        <div className="aptitude-container">

          <div className="aptitude-message-card">

            <div className="aptitude-message-icon">
              🧠
            </div>

            <h1>Aptitude Practice</h1>

            <p>
              No aptitude questions are available yet.
            </p>

            <button
              className="aptitude-primary-button"
              onClick={() =>
                navigate("/dashboard")
              }
            >
              ← Back to Dashboard
            </button>

          </div>

        </div>
      </div>
    );
  }

  // =========================================
  // Result Page
  // =========================================
  if (submitted) {
    const percentage = Math.round(
      (score / questions.length) * 100
    );

    let verdict =
      "Keep practising. You will improve.";

    if (percentage >= 80) {
      verdict = "Excellent work! 🎉";
    } else if (percentage >= 60) {
      verdict =
        "Good job. A little more practice will help.";
    }

    return (
      <div className="aptitude-page">
        <div className="aptitude-container">

          <div className="aptitude-result-card">

            <div className="result-success-icon">
              {percentage >= 60 ? "🎉" : "💪"}
            </div>

            <h1>
              Aptitude Test Completed
            </h1>

            <p className="result-verdict">
              {verdict}
            </p>

            <div className="aptitude-result-score">
              {score}
              <span>
                / {questions.length}
              </span>
            </div>

            <div className="aptitude-result-percentage">
              {percentage}%
            </div>

            <div className="aptitude-result-bar">
              <div
                className="aptitude-result-bar-fill"
                style={{
                  width: `${percentage}%`,
                }}
              ></div>
            </div>

            {/* Save Status */}

            {saveStatus === "saving" && (
              <div className="result-save-message">
                Saving your result...
              </div>
            )}

            {saveStatus === "saved" && (
              <div className="result-save-message result-save-success">
                ✅ Your result has been saved.
              </div>
            )}

            {saveStatus === "failed" && (
              <div className="result-save-message result-save-error">

                ❌ Your result could not be saved.

                <button
                  type="button"
                  className="save-again-button"
                  onClick={() =>
                    saveResult(score)
                  }
                >
                  Try saving again
                </button>

              </div>
            )}

            {/* Actions */}

            <div className="aptitude-result-actions">

              <button
                className="aptitude-primary-button"
                onClick={handleRestart}
              >
                Try Again
              </button>

              <button
                className="aptitude-outline-button"
                onClick={() =>
                  navigate("/progress")
                }
              >
                View Progress
              </button>

              <button
                className="aptitude-outline-button"
                onClick={() =>
                  navigate("/dashboard")
                }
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
  // Current Question
  // =========================================
  const question = questions[currentQuestion];

  const options = [
    question.optionA,
    question.optionB,
    question.optionC,
    question.optionD,
  ];

  const progress = Math.round(
    ((currentQuestion + 1) /
      questions.length) *
      100
  );

  const isLast =
    currentQuestion === questions.length - 1;

  // =========================================
  // Main Question UI
  // =========================================
  return (
    <div className="aptitude-page">

      <div className="aptitude-container">

        {/* =====================================
            HEADER
        ===================================== */}

        <header className="aptitude-header">

          <div className="aptitude-title-area">

            <div className="aptitude-title-icon">
              🧠
            </div>

            <div>
              <h1>
                Aptitude Practice
              </h1>

              <p>
                Test your quantitative, logical,
                and reasoning skills.
              </p>
            </div>

          </div>

          <button
            className="aptitude-outline-button"
            onClick={() =>
              navigate("/dashboard")
            }
          >
            ← Dashboard
          </button>

        </header>

        {/* =====================================
            PROGRESS
        ===================================== */}

        <section className="aptitude-progress-card">

          <div className="aptitude-progress-top">

            <span>
              Question {currentQuestion + 1} of{" "}
              {questions.length}
            </span>

            <strong>
              {progress}%
            </strong>

          </div>

          <div className="aptitude-progress-track">
            <div
              className="aptitude-progress-fill"
              style={{
                width: `${progress}%`,
              }}
            ></div>
          </div>

        </section>

        {/* =====================================
            QUESTION
        ===================================== */}

        <section className="aptitude-question-card">

          <div className="aptitude-question-meta">

            <span className="question-number">
              Question {currentQuestion + 1}
            </span>

            {question.category && (
              <span className="question-category">
                {question.category}
              </span>
            )}

          </div>

          <h2>
            {question.question}
          </h2>

          {/* Options */}

          <div className="aptitude-options">

            {options.map((option, index) => {

              const isSelected =
                selectedAnswer === option;

              return (
                <button
                  key={index}
                  type="button"
                  className={
                    isSelected
                      ? "aptitude-option selected"
                      : "aptitude-option"
                  }
                  onClick={() =>
                    handleAnswer(option)
                  }
                >

                  <span className="option-letter">
                    {String.fromCharCode(
                      65 + index
                    )}
                  </span>

                  <span className="option-text">
                    {option}
                  </span>

                  {isSelected && (
                    <span className="option-check">
                      ✓
                    </span>
                  )}

                </button>
              );
            })}

          </div>

          {/* Warning */}

          {message && (
            <div className="aptitude-warning">
              ⚠️ {message}
            </div>
          )}

          {/* Navigation */}

          <div className="aptitude-navigation">

            <button
              className="aptitude-outline-button"
              onClick={handlePrevious}
              disabled={currentQuestion === 0}
            >
              ← Previous
            </button>

            {isLast ? (

              <button
                className="aptitude-primary-button"
                onClick={handleSubmit}
              >
                Submit Test ✓
              </button>

            ) : (

              <button
                className="aptitude-primary-button"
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

export default Aptitude;