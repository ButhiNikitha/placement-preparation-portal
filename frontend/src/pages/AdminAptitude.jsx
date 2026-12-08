import { useEffect, useState } from "react";

function AdminAptitude() {

  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);

  const [showForm, setShowForm] = useState(false);
  const [editingQuestion, setEditingQuestion] = useState(null);

  const [formData, setFormData] = useState({
    question: "",
    optionA: "",
    optionB: "",
    optionC: "",
    optionD: "",
    correctAnswer: "",
    category: "",
  });


  // =========================
  // Logout
  // =========================

  const handleLogout = () => {

    localStorage.removeItem("user");
    localStorage.removeItem("token");

    window.location.href = "/login";
  };


  // =========================
  // Handle Unauthorized
  // =========================

  const handleUnauthorized = () => {

    localStorage.removeItem("user");
    localStorage.removeItem("token");

    alert("Your session has expired or you are not authorized.");

    window.location.href = "/login";
  };


  // =========================
  // Load Questions
  // =========================

  const loadQuestions = async () => {

    try {

      const token = localStorage.getItem("token");

      if (!token) {
        handleUnauthorized();
        return;
      }


      const response = await fetch(
        "http://localhost:8080/api/aptitude/questions",
        {
          method: "GET",

          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );


      if (response.status === 401 ||
          response.status === 403) {

        handleUnauthorized();
        return;
      }


      if (!response.ok) {

        throw new Error(
          "Failed to fetch questions"
        );
      }


      const data = await response.json();

      setQuestions(data);
      setLoading(false);

    } catch (error) {

      console.error(
        "Error loading questions:",
        error
      );

      setLoading(false);

      alert("Could not load aptitude questions.");
    }
  };


  useEffect(() => {
    loadQuestions();
  }, []);


  // =========================
  // Handle Input
  // =========================

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };


  // =========================
  // Reset Form
  // =========================

  const resetForm = () => {

    setFormData({
      question: "",
      optionA: "",
      optionB: "",
      optionC: "",
      optionD: "",
      correctAnswer: "",
      category: "",
    });
  };


  // =========================
  // Open Add Form
  // =========================

  const handleAddQuestion = () => {

    setEditingQuestion(null);

    resetForm();

    setShowForm(true);
  };


  // =========================
  // Open Edit Form
  // =========================

  const handleEditQuestion = (question) => {

    setEditingQuestion(question);

    setFormData({
      question: question.question,
      optionA: question.optionA,
      optionB: question.optionB,
      optionC: question.optionC,
      optionD: question.optionD,
      correctAnswer: question.correctAnswer,
      category: question.category,
    });

    setShowForm(true);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };


  // =========================
  // Save Question
  // =========================

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const token = localStorage.getItem("token");

      if (!token) {
        handleUnauthorized();
        return;
      }


      const url = editingQuestion
        ? `http://localhost:8080/api/aptitude/questions/${editingQuestion.id}`
        : "http://localhost:8080/api/aptitude/questions";


      const method = editingQuestion
        ? "PUT"
        : "POST";


      const response = await fetch(url, {

        method: method,

        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },

        body: JSON.stringify(formData),

      });


      if (response.status === 401 ||
          response.status === 403) {

        handleUnauthorized();
        return;
      }


      if (!response.ok) {

        throw new Error(
          "Failed to save question"
        );
      }


      alert(
        editingQuestion
          ? "Question updated successfully!"
          : "Question added successfully!"
      );


      setShowForm(false);
      setEditingQuestion(null);

      resetForm();

      loadQuestions();

    } catch (error) {

      console.error(
        "Error saving question:",
        error
      );

      alert("Could not save question.");
    }
  };


  // =========================
  // Delete Question
  // =========================

  const handleDelete = async (id) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this question?"
    );


    if (!confirmDelete) {
      return;
    }


    try {

      const token = localStorage.getItem("token");

      if (!token) {
        handleUnauthorized();
        return;
      }


      const response = await fetch(
        `http://localhost:8080/api/aptitude/questions/${id}`,
        {
          method: "DELETE",

          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );


      if (response.status === 401 ||
          response.status === 403) {

        handleUnauthorized();
        return;
      }


      if (!response.ok) {

        throw new Error(
          "Failed to delete question"
        );
      }


      alert(
        "Question deleted successfully!"
      );


      loadQuestions();

    } catch (error) {

      console.error(
        "Error deleting question:",
        error
      );

      alert("Could not delete question.");
    }
  };


  // =========================
  // Loading
  // =========================

  if (loading) {

    return (
      <h2 className="quiz-message">
        Loading aptitude questions...
      </h2>
    );
  }


  // =========================
  // UI
  // =========================

  return (

    <div className="admin-page">

      {/* HEADER */}

      <header className="admin-header">

        <div className="logo">
          Prep<span>Portal</span>
        </div>

        <h2>
          Aptitude Question Management
        </h2>

        <button
          className="logout-btn"
          onClick={handleLogout}
        >
          Logout
        </button>

      </header>


      <main className="admin-content">

        {/* HEADING */}

        <div className="admin-heading">

          <h1>
            🧠 Manage Aptitude Questions
          </h1>

          <p>
            Add, edit, and delete aptitude practice questions.
          </p>

        </div>


        {/* ACTION BUTTONS */}

        <div className="admin-question-actions">

          <button
            className="primary-btn"
            onClick={handleAddQuestion}
          >
            ➕ Add New Question
          </button>


          <button
            className="secondary-btn"
            onClick={() => {
              window.location.href = "/admin";
            }}
          >
            ← Back to Admin
          </button>

        </div>


        {/* ADD / EDIT FORM */}

        {showForm && (

          <div className="admin-form-card">

            <h2>
              {editingQuestion
                ? "✏️ Edit Question"
                : "➕ Add Question"}
            </h2>


            <form onSubmit={handleSubmit}>

              <label>
                Question
              </label>

              <textarea
                name="question"
                value={formData.question}
                onChange={handleChange}
                placeholder="Enter question"
                required
              />


              <label>
                Option A
              </label>

              <input
                type="text"
                name="optionA"
                value={formData.optionA}
                onChange={handleChange}
                placeholder="Enter option A"
                required
              />


              <label>
                Option B
              </label>

              <input
                type="text"
                name="optionB"
                value={formData.optionB}
                onChange={handleChange}
                placeholder="Enter option B"
                required
              />


              <label>
                Option C
              </label>

              <input
                type="text"
                name="optionC"
                value={formData.optionC}
                onChange={handleChange}
                placeholder="Enter option C"
                required
              />


              <label>
                Option D
              </label>

              <input
                type="text"
                name="optionD"
                value={formData.optionD}
                onChange={handleChange}
                placeholder="Enter option D"
                required
              />


              <label>
                Correct Answer
              </label>

              <select
                name="correctAnswer"
                value={formData.correctAnswer}
                onChange={handleChange}
                required
              >

                <option value="">
                  Select Correct Answer
                </option>

                <option value={formData.optionA}>
                  {formData.optionA || "Option A"}
                </option>

                <option value={formData.optionB}>
                  {formData.optionB || "Option B"}
                </option>

                <option value={formData.optionC}>
                  {formData.optionC || "Option C"}
                </option>

                <option value={formData.optionD}>
                  {formData.optionD || "Option D"}
                </option>

              </select>


              <label>
                Category
              </label>

              <input
                type="text"
                name="category"
                value={formData.category}
                onChange={handleChange}
                placeholder="Example: Quantitative Aptitude"
                required
              />


              <div className="admin-form-buttons">

                <button
                  type="submit"
                  className="primary-btn"
                >
                  {editingQuestion
                    ? "Update Question"
                    : "Add Question"}
                </button>


                <button
                  type="button"
                  className="secondary-btn"
                  onClick={() => {

                    setShowForm(false);
                    setEditingQuestion(null);

                    resetForm();

                  }}
                >
                  Cancel
                </button>

              </div>

            </form>

          </div>

        )}


        {/* EXISTING QUESTIONS */}

        <div className="admin-questions-section">

          <h2>
            Existing Questions ({questions.length})
          </h2>


          {questions.length === 0 ? (

            <p className="no-results">
              No aptitude questions available.
            </p>

          ) : (

            <div className="admin-question-list">

              {questions.map((question, index) => (

                <div
                  className="admin-question-card"
                  key={question.id}
                >

                  <div className="admin-question-top">

                    <span className="question-number">
                      #{index + 1}
                    </span>

                    <span className="question-category">
                      {question.category}
                    </span>

                  </div>


                  <h3>
                    {question.question}
                  </h3>


                  <div className="admin-options">

                    <p>
                      <strong>A:</strong>{" "}
                      {question.optionA}
                    </p>

                    <p>
                      <strong>B:</strong>{" "}
                      {question.optionB}
                    </p>

                    <p>
                      <strong>C:</strong>{" "}
                      {question.optionC}
                    </p>

                    <p>
                      <strong>D:</strong>{" "}
                      {question.optionD}
                    </p>

                  </div>


                  <p className="correct-answer">

                    ✅ Correct Answer:{" "}

                    <strong>
                      {question.correctAnswer}
                    </strong>

                  </p>


                  <div className="admin-question-buttons">

                    <button
                      className="edit-question-btn"
                      onClick={() =>
                        handleEditQuestion(question)
                      }
                    >
                      ✏️ Edit
                    </button>


                    <button
                      className="delete-question-btn"
                      onClick={() =>
                        handleDelete(question.id)
                      }
                    >
                      🗑️ Delete
                    </button>

                  </div>

                </div>

              ))}

            </div>

          )}

        </div>

      </main>

    </div>
  );
}

export default AdminAptitude;
