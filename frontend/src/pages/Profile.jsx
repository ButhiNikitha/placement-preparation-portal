import { useEffect, useState } from "react";

function Profile() {

  const [user, setUser] = useState(null);

  useEffect(() => {

    const storedUser =
      localStorage.getItem("user");

    if (!storedUser) {
      return;
    }

    try {

      const userData =
        JSON.parse(storedUser);

      setUser(userData);

    } catch (error) {

      console.error(
        "Error reading user data:",
        error
      );

      localStorage.removeItem("user");
      localStorage.removeItem("token");

    }

  }, []);


  // =========================================
  // Logout
  // =========================================

  const handleLogout = () => {

    localStorage.removeItem("user");
    localStorage.removeItem("token");

    window.location.href = "/login";

  };


  // =========================================
  // Login Required
  // =========================================

  if (!user) {

    return (

      <div className="quiz-page">

        <div className="quiz-card">

          <h1>
            🔒 Login Required
          </h1>

          <p>
            Please login to view your profile.
          </p>

          <button
            className="primary-btn"
            onClick={() => {
              window.location.href =
                "/login";
            }}
          >
            Go to Login
          </button>

        </div>

      </div>

    );

  }


  // =========================================
  // Avatar Letter
  // =========================================

  const avatarLetter =
    user.fullName
      ? user.fullName.charAt(0).toUpperCase()
      : "U";


  // =========================================
  // Role Text
  // =========================================

  const role =
    user.role || "STUDENT";


  return (

    <div className="profile-page">

      <div className="profile-container">


        {/* =================================
            HEADING
            ================================= */}

        <div className="profile-heading">

          <h1>
            👤 My Profile
          </h1>

          <p>
            View your account information
            and preparation details.
          </p>

        </div>


        {/* =================================
            PROFILE CARD
            ================================= */}

        <div className="profile-card">


          {/* Avatar */}

          <div className="profile-avatar">

            {avatarLetter}

          </div>


          {/* Information */}

          <div className="profile-info">

            <h2>
              {user.fullName}
            </h2>


            {/* Email */}

            <div className="profile-detail">

              <strong>
                📧 Email
              </strong>

              <span>
                {user.email}
              </span>

            </div>


            {/* User ID */}

            <div className="profile-detail">

              <strong>
                🆔 User ID
              </strong>

              <span>
                {user.id}
              </span>

            </div>


            {/* Role */}

            <div className="profile-detail">

              <strong>
                🔐 Account Role
              </strong>

              <span
                style={{
                  fontWeight: "700",
                  color:
                    role === "ADMIN"
                      ? "#4f46e5"
                      : "#16a34a",
                }}
              >
                {role}
              </span>

            </div>


          </div>

        </div>


        {/* =================================
            ACCOUNT INFORMATION
            ================================= */}

        <div className="profile-card">

          <div className="profile-info">

            <h2>
              📋 Account Information
            </h2>


            <div className="profile-detail">

              <strong>
                Account Status
              </strong>

              <span>
                ✅ Active
              </span>

            </div>


            <div className="profile-detail">

              <strong>
                Portal Access
              </strong>

              <span>
                {role === "ADMIN"
                  ? "Administrator"
                  : "Student"}
              </span>

            </div>


            <div className="profile-detail">

              <strong>
                Preparation Platform
              </strong>

              <span>
                PrepPortal
              </span>

            </div>

          </div>

        </div>


        {/* =================================
            ACTION BUTTONS
            ================================= */}

        <div className="profile-actions">


          {/* Back */}

          <button
            className="primary-btn"
            onClick={() => {

              if (role === "ADMIN") {

                window.location.href =
                  "/admin";

              } else {

                window.location.href =
                  "/dashboard";

              }

            }}
          >
            {role === "ADMIN"
              ? "← Back to Admin"
              : "← Back to Dashboard"}
          </button>


          {/* Logout */}

          <button
            className="logout-btn profile-logout"
            onClick={handleLogout}
          >
            Logout
          </button>

        </div>


      </div>

    </div>

  );

}

export default Profile;