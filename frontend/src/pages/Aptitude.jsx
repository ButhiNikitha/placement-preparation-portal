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
  const [saveStatus, setSaveStatus] = useState("idle"); // idle | saving | saved | failed
  const [message, setMessage] = useState("");

  const selectedAnswer = answers[currentQuestion] || "";

  // ---------- Load questions ----------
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
        console.error("Error loading aptitude questions:", error);
        setLoadError("Could not load aptitude questions. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    loadQuestions();
  }, []);

  // ---------- Actions ----------
  const handleAnswer = (answer) => {
    setMessage("");
    setAnswers((previous) => ({ ...previous, [currentQuestion]: answer }));
  };

  const handleNext = () => {
    if (!selectedAnswer) {
      setMessage("Please select an answer before continuing.");
      return;
    }
    setMessage("");
    setCurrentQuestion((index) => Math.min(index + 1, questions.length - 1));
  };

  const handlePrevious = () => {
    setMessage("");
    setCurrentQuestion((index) => Math.max(index - 1, 0));
  };

  const saveResult = async (finalScore) => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    setSaveStatus("saving");

    try {
      // userId is NOT sent. The backend takes it from the JWT.
      const response = await fetch("http://localhost:8080/api/results", {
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
      });

      if (response.status === 401 || response.status === 403) {
        localStorage.removeItem("user");
        localStorage.removeItem("token");
        navigate("/login");
        return;
      }

      if (!response.ok) {
        throw new Error("Failed to save result");
      }

      setSaveStatus("saved");
    } catch (error) {
      console.error("Error saving aptitude result:", error);
      setSaveStatus("failed");
    }
  };

  const handleSubmit = async () => {
    if (!selectedAnswer) {
      setMessage("Please answer the current question before submitting.");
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

  const handleRestart = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setScore(0);
    setSubmitted(false);
    setSaveStatus("idle");
    setMessage("");
  };

  // ---------- Loading ----------
  if (loading) {
    return (
      <div className="quiz-page">
        <div className="quiz-card quiz-center">
          <p className="quiz-message">Loading aptitude questions...</p>
        </div>
      </div>
    );
  }

  // ---------- Error ----------
  if (loadError) {
    return (
      <div className="quiz-page">
        <div className="quiz-card quiz-center">
          <h1>🧠 Aptitude Practice</h1>
          <p className="quiz-message quiz-error">{loadError}</p>
          <div className="result-actions">
            <button className="primary-btn" onClick={() => window.location.reload()}>
              Retry
            </button>
            <button className="secondary-btn" onClick={() => navigate("/dashboard")}>
              ← Dashboard
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ---------- Empty ----------
  if (questions.length === 0) {
    return (
      <div className="quiz-page">
        <div className="quiz-card quiz-center">
          <h1>🧠 Aptitude Practice</h1>
          <p className="quiz-message">No aptitude questions are available yet.</p>
          <div className="result-actions">
            <button className="primary-btn" onClick={() => navigate("/dashboard")}>
              ← Back to Dashboard
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ---------- Result ----------
  if (submitted) {
    const percentage = Math.round((score / questions.length) * 100);

    let verdict = "Keep practising. You will improve.";
    if (percentage >= 80) verdict = "Excellent work!";
    else if (percentage >= 60) verdict = "Good job. A little more practice will help.";

    return (
      <div className="quiz-page">
        <div className="result-card">
          <h2>🎉 Aptitude Test Completed</h2>

          <div className="result-score">
            {score} / {questions.length}
          </div>

          <p className="result-percent">{percentage}%</p>
          <p className="result-message">{verdict}</p>

          {saveStatus === "saving" && (
            <p className="save-status">Saving your result...</p>
          )}
          {saveStatus === "saved" && (
            <p className="save-status save-ok">✅ Your result has been saved.</p>
          )}
          {saveStatus === "failed" && (
            <p className="save-status save-fail">
              ❌ Your result could not be saved.{" "}
              <button
                type="button"
                className="link-btn"
                onClick={() => saveResult(score)}
              >
                Try saving again
              </button>
            </p>
          )}

          <div className="result-actions">
            <button className="primary-btn" onClick={handleRestart}>
              Try Again
            </button>
            <button className="secondary-btn" onClick={() => navigate("/progress")}>
              View Progress
            </button>
            <button className="secondary-btn" onClick={() => navigate("/dashboard")}>
              Dashboard
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ---------- Question ----------
  const question = questions[currentQuestion];
  const options = [
    question.optionA,
    question.optionB,
    question.optionC,
    question.optionD,
  ];
  const progress = Math.round(((currentQuestion + 1) / questions.length) * 100);
  const isLast = currentQuestion === questions.length - 1;

  return (
    <div className="quiz-page">
      <div className="quiz-container">
        <div className="quiz-header">
          <div>
            <h1>🧠 Aptitude Practice</h1>
            <p>Test your quantitative, logical, and reasoning skills.</p>
          </div>

          <button className="secondary-btn" onClick={() => navigate("/dashboard")}>
            ← Dashboard
          </button>
        </div>

        <div className="quiz-progress">
          <div className="quiz-progress-text">
            <span>
              Question {currentQuestion + 1} of {questions.length}
            </span>
            <span>{progress}%</span>
          </div>

          <div className="quiz-progress-track">
            <div
              className="quiz-progress-fill"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="quiz-question-card">
          <div className="quiz-meta">
            <span>Question {currentQuestion + 1}</span>
            {question.category && (
              <span className="quiz-category">{question.category}</span>
            )}
          </div>

          <h3>{question.question}</h3>

          <div className="options">
            {options.map((option, index) => (
              <button
                key={index}
                type="button"
                className={
                  selectedAnswer === option
                    ? "option-btn option-selected"
                    : "option-btn"
                }
                onClick={() => handleAnswer(option)}
              >
                <span className="option-letter">
                  {String.fromCharCode(65 + index)}
                </span>
                <span className="option-text">{option}</span>
              </button>
            ))}
          </div>

          {message && <p className="quiz-warning">{message}</p>}

          <div className="quiz-actions">
            <button
              className="secondary-btn"
              onClick={handlePrevious}
              disabled={currentQuestion === 0}
            >
              ← Previous
            </button>

            {isLast ? (
              <button className="primary-btn" onClick={handleSubmit}>
                Submit Test
              </button>
            ) : (
              <button className="primary-btn" onClick={handleNext}>
                Next →
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Aptitude;
