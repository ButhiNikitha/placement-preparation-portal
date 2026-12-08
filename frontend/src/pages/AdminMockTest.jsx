import { useEffect, useState } from "react";

function AdminMockTest() {

  const [questions, setQuestions] = useState([]);

  const [formData, setFormData] = useState({
    question: "",
    optionA: "",
    optionB: "",
    optionC: "",
    optionD: "",
    correctAnswer: "",
    category: "",
  });

  const [editingId, setEditingId] = useState(null);


  // =========================
  // Logout
  // =========================

  const handleLogout = () => {

    localStorage.removeItem("user");
    localStorage.removeItem("token");

    window.location.href = "/login";
  };


  // =========================
  // Unauthorized
  // =========================

  const handleUnauthorized = () => {

    localStorage.removeItem("user");
    localStorage.removeItem("token");

    alert(
      "Your session has expired or you are not authorized."
    );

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
        "http://localhost:8080/api/mock-test/questions",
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
          "Failed to load questions"
        );
      }


      const data = await response.json();

      setQuestions(data);

    } catch (error) {

      console.error(
        "Error loading questions:",
        error
      );

      alert("Could not load mock test questions.");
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
  // Add / Update
  // =========================

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const token = localStorage.getItem("token");

      if (!token) {
        handleUnauthorized();
        return;
      }


      const url = editingId
        ? `http://localhost:8080/api/mock-test/questions/${editingId}`
        : "http://localhost:8080/api/mock-test/questions";


      const method = editingId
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
          "Operation failed"
        );
      }


      alert(
        editingId
          ? "Question updated successfully!"
          : "Question added successfully!"
      );


      resetForm();

      setEditingId(null);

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
  // Edit
  // =========================

  const handleEdit = (question) => {

    setEditingId(question.id);

    setFormData({
      question: question.question,
      optionA: question.optionA,
      optionB: question.optionB,
      optionC: question.optionC,
      optionD: question.optionD,
      correctAnswer: question.correctAnswer,
      category: question.category,
    });


    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };


  // =========================
  // Delete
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
        `http://localhost:8080/api/mock-test/questions/${id}`,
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
          "Delete failed"
        );
      }


      alert(
        "Question deleted successfully!"
      );


      loadQuestions();

    } catch (error) {

      console.error(
        "Delete error:",
        error
      );

      alert("Could not delete question.");
    }
  };


  // =========================
  // Cancel
  // =========================

  const handleCancel = () => {

    setEditingId(null);

    resetForm();
  };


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
          Mock Test Management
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
            📝 Mock Test Questions
          </h1>

          <p>
            Add, edit, and delete questions used in mock tests.
          </p>

        </div>


        {/* FORM */}

        <div className="admin-card">

          <h2>

            {editingId
              ? "✏️ Edit Question"
              : "➕ Add New Question"}

          </h2>


          <form onSubmit={handleSubmit}>

            <label>
              Question
            </label>

            <textarea
              name="question"
              placeholder="Enter question"
              value={formData.question}
              onChange={handleChange}
              required
            />


            <label>
              Option A
            </label>

            <input
              type="text"
              name="optionA"
              placeholder="Enter option A"
              value={formData.optionA}
              onChange={handleChange}
              required
            />


            <label>
              Option B
            </label>

            <input
              type="text"
              name="optionB"
              placeholder="Enter option B"
              value={formData.optionB}
              onChange={handleChange}
              required
            />


            <label>
              Option C
            </label>

            <input
              type="text"
              name="optionC"
              placeholder="Enter option C"
              value={formData.optionC}
              onChange={handleChange}
              required
            />


            <label>
              Option D
            </label>

            <input
              type="text"
              name="optionD"
              placeholder="Enter option D"
              value={formData.optionD}
              onChange={handleChange}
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
                Select correct answer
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

            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
            >

              <option value="">
                Select category
              </option>

              <option value="Quantitative Aptitude">
                Quantitative Aptitude
              </option>

              <option value="Logical Reasoning">
                Logical Reasoning
              </option>

              <option value="Verbal Ability">
                Verbal Ability
              </option>

              <option value="Technical">
                Technical
              </option>

            </select>


            <div className="admin-form-buttons">

              <button
                type="submit"
                className="primary-btn"
              >
                {editingId
                  ? "Update Question"
                  : "Add Question"}
              </button>


              {editingId && (

                <button
                  type="button"
                  className="secondary-btn"
                  onClick={handleCancel}
                >
                  Cancel
                </button>

              )}

            </div>

          </form>

        </div>


        {/* QUESTION LIST */}

        <div className="admin-card">

          <h2>
            📋 Existing Mock Test Questions
          </h2>


          {questions.length === 0 ? (

            <p>
              No questions available.
            </p>

          ) : (

            <div>

              {questions.map((q, index) => (

                <div
                  key={q.id}
                  className="admin-question-card"
                  style={{
                    marginTop: "15px",
                  }}
                >

                  <h3>
                    {index + 1}. {q.question}
                  </h3>


                  <p>
                    <strong>A:</strong>{" "}
                    {q.optionA}
                  </p>

                  <p>
                    <strong>B:</strong>{" "}
                    {q.optionB}
                  </p>

                  <p>
                    <strong>C:</strong>{" "}
                    {q.optionC}
                  </p>

                  <p>
                    <strong>D:</strong>{" "}
                    {q.optionD}
                  </p>


                  <p>
                    <strong>
                      Correct Answer:
                    </strong>{" "}
                    {q.correctAnswer}
                  </p>


                  <p>
                    <strong>
                      Category:
                    </strong>{" "}
                    {q.category}
                  </p>


                  <div className="admin-question-buttons">

                    <button
                      className="edit-question-btn"
                      onClick={() =>
                        handleEdit(q)
                      }
                    >
                      ✏️ Edit
                    </button>


                    <button
                      className="delete-question-btn"
                      onClick={() =>
                        handleDelete(q.id)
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


        {/* BACK BUTTON */}

        <button
          className="primary-btn"
          onClick={() => {
            window.location.href = "/admin";
          }}
          style={{
            marginTop: "20px",
          }}
        >
          ← Back to Admin Dashboard
        </button>

      </main>

    </div>
  );
}

export default AdminMockTest;