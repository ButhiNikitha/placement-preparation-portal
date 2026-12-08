function AdminDashboard() {
  return (
    <div className="admin-page">

      {/* HEADER */}

      <header className="admin-header">

        <div className="logo">
          Prep<span>Portal</span>
        </div>

        <h2>
          Admin Dashboard
        </h2>

        <button
          className="logout-btn"
          onClick={() => {
            localStorage.removeItem("user");
            window.location.href = "/login";
          }}
        >
          Logout
        </button>

      </header>


      {/* MAIN CONTENT */}

      <main className="admin-content">

        <div className="admin-heading">

          <h1>
            ⚙️ Admin Dashboard
          </h1>

          <p>
            Manage questions, coding problems, and placement resources.
          </p>

        </div>


        {/* ADMIN CARDS */}

        <div className="admin-grid">


          {/* APTITUDE */}

          <div className="admin-card">

            <div className="admin-icon">
              🧠
            </div>

            <h2>
              Aptitude Questions
            </h2>

            <p>
              Add, edit, and delete aptitude practice questions.
            </p>

            <button
              className="primary-btn"
              onClick={() => {
                window.location.href = "/admin/aptitude";
              }}
            >
              Manage Questions
            </button>

          </div>


          {/* MOCK TEST */}

          <div className="admin-card">

            <div className="admin-icon">
              📝
            </div>

            <h2>
              Mock Test Questions
            </h2>

            <p>
              Add, edit, and delete questions used in mock tests.
            </p>

            <button
              className="primary-btn"
              onClick={() => {
                window.location.href = "/admin/mock-test";
              }}
            >
              Manage Questions
            </button>

          </div>


          {/* CODING PROBLEMS */}

          <div className="admin-card">

            <div className="admin-icon">
              💻
            </div>

            <h2>
              Coding Problems
            </h2>

            <p>
              Add, edit, and manage coding practice problems.
            </p>

            <button
              className="primary-btn"
              onClick={() => {
                window.location.href = "/admin/coding";
              }}
            >
              Manage Problems
            </button>

          </div>


          {/* USERS */}

          <div className="admin-card">

            <div className="admin-icon">
              👥
            </div>

            <h2>
              Users
            </h2>

            <p>
              View registered users in the placement portal.
            </p>

            <button
              className="primary-btn"
              onClick={() => {
                window.location.href = "/admin/users";
              }}
            >
              View Users
            </button>

          </div>


        </div>

      </main>

    </div>
  );
}

export default AdminDashboard;