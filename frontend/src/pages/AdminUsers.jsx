
import { useEffect, useState } from "react";

function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    window.location.href = "/login";
  };

  // Load users
  const loadUsers = async () => {
    setLoading(true);
    setError("");

    try {
      const token = localStorage.getItem("token");

      if (!token) {
        handleLogout();
        return;
      }

      const response = await fetch(
        "http://localhost:8080/api/admin/users",
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.status === 401 || response.status === 403) {
        alert("Your session has expired or you are not authorized.");
        handleLogout();
        return;
      }

      if (!response.ok) {
        throw new Error("Failed to load users");
      }

      const data = await response.json();

      setUsers(data);
    } catch (error) {
      console.error("Error loading users:", error);
      setError("Cannot connect to server. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  return (
    <div className="admin-page">

      {/* HEADER */}

      <header className="admin-header">

        <div className="logo">
          Prep<span>Portal</span>
        </div>

        <h2>User Management</h2>

        <button
          className="logout-btn"
          onClick={handleLogout}
        >
          Logout
        </button>

      </header>

      {/* MAIN CONTENT */}

      <main className="admin-content">

        {/* PAGE HEADING */}

        <div className="admin-heading">

          <h1>👥 Registered Users</h1>

          <p>
            View students registered in the placement preparation portal.
          </p>

        </div>

        {/* USER COUNT */}

        <div className="admin-card">

          <h2>📊 Total Registered Users</h2>

          <h1
            style={{
              textAlign: "center",
              fontSize: "48px",
              margin: "20px 0 0",
              color: "#4f46e5",
            }}
          >
            {users.length}
          </h1>

        </div>

        {/* USER LIST */}

        <div className="admin-card">

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "15px",
              flexWrap: "wrap",
            }}
          >

            <h2>📋 User List</h2>

            <button
              className="primary-btn"
              onClick={loadUsers}
              disabled={loading}
            >
              {loading ? "Refreshing..." : "↻ Refresh"}
            </button>

          </div>

          {loading ? (

            <p>Loading registered users...</p>

          ) : error ? (

            <div>
              <p style={{ color: "#dc2626" }}>{error}</p>

              <button
                className="primary-btn"
                onClick={loadUsers}
              >
                Try Again
              </button>
            </div>

          ) : users.length === 0 ? (

            <p>No registered users found.</p>

          ) : (

            <div
              style={{
                overflowX: "auto",
                marginTop: "20px",
              }}
            >

              <table
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                  minWidth: "500px",
                }}
              >

                <thead>

                  <tr>

                    <th className="admin-user-th">ID</th>
                    <th className="admin-user-th">Full Name</th>
                    <th className="admin-user-th">Email</th>

                  </tr>

                </thead>

                <tbody>

                  {users.map((user) => (

                    <tr key={user.id}>

                      <td className="admin-user-td">
                        {user.id}
                      </td>

                      <td className="admin-user-td">
                        {user.fullName}
                      </td>

                      <td className="admin-user-td">
                        {user.email}
                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

          )}

        </div>

        {/* BACK BUTTON */}

        <button
          className="primary-btn"
          onClick={() => {
            window.location.href = "/admin";
          }}
          style={{ marginTop: "20px" }}
        >
          ← Back to Admin Dashboard
        </button>

      </main>

    </div>
  );
}

export default AdminUsers;
