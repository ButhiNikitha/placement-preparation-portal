import { useEffect, useState } from "react";

function AdminCodingProblems() {

  const [problems, setProblems] = useState([]);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    difficulty: "",
    exampleInput: "",
    exampleOutput: "",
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
  // Load Coding Problems
  // =========================

  const loadProblems = async () => {

    try {

      const token = localStorage.getItem("token");

      if (!token) {
        handleUnauthorized();
        return;
      }


      const response = await fetch(
        "http://localhost:8080/api/coding/problems",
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
          "Failed to load coding problems"
        );
      }


      const data = await response.json();

      setProblems(data);

    } catch (error) {

      console.error(
        "Error loading coding problems:",
        error
      );

      alert(
        "Could not load coding problems."
      );
    }
  };


  // =========================
  // Load on page open
  // =========================

  useEffect(() => {
    loadProblems();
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
      title: "",
      description: "",
      difficulty: "",
      exampleInput: "",
      exampleOutput: "",
    });

    setEditingId(null);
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
        ? `http://localhost:8080/api/coding/problems/${editingId}`
        : "http://localhost:8080/api/coding/problems";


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
          "Failed to save coding problem"
        );
      }


      alert(
        editingId
          ? "Coding problem updated successfully!"
          : "Coding problem added successfully!"
      );


      resetForm();

      loadProblems();

    } catch (error) {

      console.error(
        "Error saving coding problem:",
        error
      );

      alert(
        "Could not save coding problem."
      );
    }
  };


  // =========================
  // Edit
  // =========================

  const handleEdit = (problem) => {

    setEditingId(problem.id);

    setFormData({
      title: problem.title,
      description: problem.description,
      difficulty: problem.difficulty,
      exampleInput: problem.exampleInput || "",
      exampleOutput: problem.exampleOutput || "",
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
      "Are you sure you want to delete this coding problem?"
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
        `http://localhost:8080/api/coding/problems/${id}`,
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
          "Failed to delete coding problem"
        );
      }


      alert(
        "Coding problem deleted successfully!"
      );


      loadProblems();

    } catch (error) {

      console.error(
        "Delete error:",
        error
      );

      alert(
        "Could not delete coding problem."
      );
    }
  };


  // =========================
  // Cancel Edit
  // =========================

  const handleCancel = () => {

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
          Coding Problem Management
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
            💻 Coding Problems
          </h1>

          <p>
            Add, edit, and delete coding practice problems.
          </p>

        </div>


        {/* FORM */}

        <div className="admin-card">

          <h2>

            {editingId
              ? "✏️ Edit Coding Problem"
              : "➕ Add New Coding Problem"}

          </h2>


          <form onSubmit={handleSubmit}>

            <label>
              Problem Title
            </label>

            <input
              type="text"
              name="title"
              placeholder="Enter problem title"
              value={formData.title}
              onChange={handleChange}
              required
            />


            <label>
              Description
            </label>

            <textarea
              name="description"
              placeholder="Enter problem description"
              value={formData.description}
              onChange={handleChange}
              rows="5"
              required
            />


            <label>
              Difficulty
            </label>

            <select
              name="difficulty"
              value={formData.difficulty}
              onChange={handleChange}
              required
            >

              <option value="">
                Select difficulty
              </option>

              <option value="Easy">
                Easy
              </option>

              <option value="Medium">
                Medium
              </option>

              <option value="Hard">
                Hard
              </option>

            </select>


            <label>
              Example Input
            </label>

            <textarea
              name="exampleInput"
              placeholder="Enter example input"
              value={formData.exampleInput}
              onChange={handleChange}
              rows="3"
            />


            <label>
              Example Output
            </label>

            <textarea
              name="exampleOutput"
              placeholder="Enter example output"
              value={formData.exampleOutput}
              onChange={handleChange}
              rows="3"
            />


            <div className="admin-form-buttons">

              <button
                type="submit"
                className="primary-btn"
              >

                {editingId
                  ? "Update Problem"
                  : "Add Problem"}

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


        {/* EXISTING PROBLEMS */}

        <div className="admin-card">

          <h2>
            📋 Existing Coding Problems
          </h2>


          {problems.length === 0 ? (

            <p>
              No coding problems available.
            </p>

          ) : (

            <div>

              {problems.map((problem, index) => (

                <div
                  key={problem.id}
                  className="admin-question-card"
                  style={{
                    marginTop: "15px",
                  }}
                >

                  <div className="admin-question-top">

                    <span className="question-number">
                      #{index + 1}
                    </span>

                    <span className="question-category">
                      {problem.difficulty}
                    </span>

                  </div>


                  <h3>
                    {problem.title}
                  </h3>


                  <p>
                    <strong>
                      Description:
                    </strong>{" "}
                    {problem.description}
                  </p>


                  <p>
                    <strong>
                      Example Input:
                    </strong>{" "}
                    {problem.exampleInput || "N/A"}
                  </p>


                  <p>
                    <strong>
                      Example Output:
                    </strong>{" "}
                    {problem.exampleOutput || "N/A"}
                  </p>


                  <div className="admin-question-buttons">

                    <button
                      className="edit-question-btn"
                      onClick={() =>
                        handleEdit(problem)
                      }
                    >
                      ✏️ Edit
                    </button>


                    <button
                      className="delete-question-btn"
                      onClick={() =>
                        handleDelete(problem.id)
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

export default AdminCodingProblems;