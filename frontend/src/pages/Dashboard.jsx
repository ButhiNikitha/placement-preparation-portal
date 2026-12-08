import { useEffect, useState } from "react";

function Dashboard() {

  const [results, setResults] = useState([]);
  const [submissions, setSubmissions] = useState([]);

  const [loading, setLoading] = useState(true);


  // =========================================
  // Load Dashboard Data
  // =========================================

  useEffect(() => {

    const storedUser =
      localStorage.getItem("user");

    const token =
      localStorage.getItem("token");


    // Login required

    if (!storedUser || !token) {

      setLoading(false);
      return;

    }


    let user;


    try {

      user =
        JSON.parse(storedUser);

    } catch (error) {

      console.error(
        "Invalid user data:",
        error
      );

      localStorage.removeItem("user");
      localStorage.removeItem("token");

      setLoading(false);

      return;

    }


    const loadDashboardData = async () => {

      try {

        // =====================================
        // Get Test Results
        // =====================================

        const resultsResponse =
          await fetch(
            `http://localhost:8080/api/results/user/${user.id}`,
            {
              method: "GET",

              headers: {
                Authorization:
                  `Bearer ${token}`,
              },
            }
          );


        // Unauthorized

        if (
          resultsResponse.status === 401 ||
          resultsResponse.status === 403
        ) {

          localStorage.removeItem("user");
          localStorage.removeItem("token");

          alert(
            "Your session has expired. Please login again."
          );

          window.location.href =
            "/login";

          return;

        }


        if (!resultsResponse.ok) {

          throw new Error(
            "Failed to fetch test results"
          );

        }


        const resultsData =
          await resultsResponse.json();


        // =====================================
        // Get Coding Submissions
        // =====================================

        const submissionsResponse =
          await fetch(
            `http://localhost:8080/api/coding/submissions/user/${user.id}`,
            {
              method: "GET",

              headers: {
                Authorization:
                  `Bearer ${token}`,
              },
            }
          );


        // Unauthorized

        if (
          submissionsResponse.status === 401 ||
          submissionsResponse.status === 403
        ) {

          localStorage.removeItem("user");
          localStorage.removeItem("token");

          alert(
            "Your session has expired. Please login again."
          );

          window.location.href =
            "/login";

          return;

        }


        if (!submissionsResponse.ok) {

          throw new Error(
            "Failed to fetch coding submissions"
          );

        }


        const submissionsData =
          await submissionsResponse.json();


        setResults(resultsData);
        setSubmissions(submissionsData);

      } catch (error) {

        console.error(
          "Error loading dashboard data:",
          error
        );

      } finally {

        setLoading(false);

      }

    };


    loadDashboardData();

  }, []);


  // =========================================
  // Test Statistics
  // =========================================

  const totalTests =
    results.length;


  const totalQuestions =
    results.reduce(
      (total, result) =>
        total +
        (result.totalQuestions || 0),
      0
    );


  const bestScore =
    results.length > 0
      ? Math.max(
          ...results.map(
            (result) =>
              result.totalQuestions > 0
                ? (
                    result.score /
                    result.totalQuestions
                  ) * 100
                : 0
          )
        )
      : 0;


  const averageScore =
    results.length > 0
      ? Math.round(
          results.reduce(
            (total, result) =>
              total +
              (
                result.totalQuestions > 0
                  ? (
                      result.score /
                      result.totalQuestions
                    ) * 100
                  : 0
              ),
            0
          ) / results.length
        )
      : 0;


  // =========================================
  // Aptitude Tests
  // =========================================

  const aptitudeTests =
    results.filter(
      (result) =>
        result.testType ===
        "Aptitude Practice"
    ).length;


  // =========================================
  // Mock Tests
  // =========================================

  const mockTests =
    results.filter(
      (result) =>
        result.testType ===
        "Mock Test"
    ).length;


  // =========================================
  // Coding Statistics
  // =========================================

  const totalSubmissions =
    submissions.length;


  const acceptedSubmissions =
    submissions.filter(
      (submission) =>
        submission.result ===
        "Accepted"
    ).length;


  const wrongSubmissions =
    submissions.filter(
      (submission) =>
        submission.result !==
        "Accepted"
    ).length;


  // =========================================
  // User
  // =========================================

  const storedUser =
    localStorage.getItem("user");

  let user = null;


  try {

    user =
      storedUser
        ? JSON.parse(storedUser)
        : null;

  } catch {

    user = null;

  }


  // =========================================
  // Loading
  // =========================================

  if (loading) {

    return (
      <div className="dashboard-page">

        <div className="dashboard-content">

          <h2>
            Loading your dashboard...
          </h2>

        </div>

      </div>
    );

  }


  // =========================================
  // Login Required
  // =========================================

  if (!user) {

    return (
      <div className="dashboard-page">

        <div className="dashboard-content">

          <div className="welcome-section">

            <h1>
              🔒 Login Required
            </h1>

            <p>
              Please login to view your dashboard.
            </p>

            <button
              className="primary-btn"
              onClick={() => {
                window.location.href =
                  "/login";
              }}
            >
              Login
            </button>

          </div>

        </div>

      </div>
    );

  }


  // =========================================
  // Dashboard UI
  // =========================================

  return (

    <div className="dashboard-page">


      {/* =====================================
          HEADER
          ===================================== */}

      <header className="dashboard-header">

        <div className="logo">
          Prep<span>Portal</span>
        </div>


        <button
          className="logout-btn"
          onClick={() => {

            localStorage.removeItem(
              "user"
            );

            localStorage.removeItem(
              "token"
            );

            window.location.href =
              "/login";

          }}
        >
          Logout
        </button>

      </header>


      {/* =====================================
          MAIN CONTENT
          ===================================== */}

      <main className="dashboard-content">


        {/* ===================================
            WELCOME
            =================================== */}

        <div className="welcome-section">

          <h1>
            Welcome, {user.fullName} 👋
          </h1>

          <p>
            Start your placement preparation
            and improve your skills every day.
          </p>

        </div>


        {/* ===================================
            MAIN STATISTICS
            =================================== */}

        <div className="dashboard-stats">


          {/* Total Tests */}

          <div className="dashboard-stat-card">

            <div className="dashboard-stat-icon">
              📝
            </div>

            <div>

              <h3>
                {totalTests}
              </h3>

              <p>
                Total Tests
              </p>

            </div>

          </div>


          {/* Questions */}

          <div className="dashboard-stat-card">

            <div className="dashboard-stat-icon">
              📚
            </div>

            <div>

              <h3>
                {totalQuestions}
              </h3>

              <p>
                Questions
              </p>

            </div>

          </div>


          {/* Best Score */}

          <div className="dashboard-stat-card">

            <div className="dashboard-stat-icon">
              🏆
            </div>

            <div>

              <h3>
                {Math.round(bestScore)}%
              </h3>

              <p>
                Best Score
              </p>

            </div>

          </div>


          {/* Average Score */}

          <div className="dashboard-stat-card">

            <div className="dashboard-stat-icon">
              📈
            </div>

            <div>

              <h3>
                {averageScore}%
              </h3>

              <p>
                Average Score
              </p>

            </div>

          </div>


        </div>


        {/* ===================================
            CODING STATISTICS
            =================================== */}

        <div className="dashboard-stats">


          {/* Total Coding Submissions */}

          <div className="dashboard-stat-card">

            <div className="dashboard-stat-icon">
              💻
            </div>

            <div>

              <h3>
                {totalSubmissions}
              </h3>

              <p>
                Coding Submissions
              </p>

            </div>

          </div>


          {/* Accepted */}

          <div className="dashboard-stat-card">

            <div className="dashboard-stat-icon">
              ✅
            </div>

            <div>

              <h3>
                {acceptedSubmissions}
              </h3>

              <p>
                Accepted
              </p>

            </div>

          </div>


          {/* Wrong Answers */}

          <div className="dashboard-stat-card">

            <div className="dashboard-stat-icon">
              ❌
            </div>

            <div>

              <h3>
                {wrongSubmissions}
              </h3>

              <p>
                Wrong Answers
              </p>

            </div>

          </div>


          {/* Acceptance Rate */}

          <div className="dashboard-stat-card">

            <div className="dashboard-stat-icon">
              🎯
            </div>

            <div>

              <h3>
                {
                  totalSubmissions > 0
                    ? Math.round(
                        (
                          acceptedSubmissions /
                          totalSubmissions
                        ) * 100
                      )
                    : 0
                }%
              </h3>

              <p>
                Acceptance Rate
              </p>

            </div>

          </div>


        </div>


        {/* ===================================
            PREPARATION SUMMARY
            =================================== */}

        <div className="dashboard-summary">


          {/* Aptitude */}

          <div className="dashboard-summary-card">

            <h3>
              🧠 Aptitude Tests
            </h3>

            <p>
              {aptitudeTests} completed
            </p>

          </div>


          {/* Mock Tests */}

          <div className="dashboard-summary-card">

            <h3>
              📝 Mock Tests
            </h3>

            <p>
              {mockTests} completed
            </p>

          </div>


          {/* Average */}

          <div className="dashboard-summary-card">

            <h3>
              📊 Average Performance
            </h3>

            <p>
              {averageScore}% overall
            </p>

          </div>


        </div>


        {/* ===================================
            FEATURE CARDS
            =================================== */}

        <div className="dashboard-grid">


          {/* Aptitude */}

          <div className="dashboard-card">

            <div className="dashboard-icon">
              🧠
            </div>

            <h2>
              Aptitude Practice
            </h2>

            <p>
              Practice quantitative aptitude,
              reasoning, and verbal questions.
            </p>

            <button
              onClick={() => {
                window.location.href =
                  "/aptitude";
              }}
            >
              Start Practice
            </button>

          </div>


          {/* Coding */}

          <div className="dashboard-card">

            <div className="dashboard-icon">
              💻
            </div>

            <h2>
              Coding Practice
            </h2>

            <p>
              Solve coding problems and improve
              your programming skills.
            </p>

            <button
              onClick={() => {
                window.location.href =
                  "/coding";
              }}
            >
              Start Coding
            </button>

          </div>


          {/* Mock Test */}

          <div className="dashboard-card">

            <div className="dashboard-icon">
              📝
            </div>

            <h2>
              Mock Tests
            </h2>

            <p>
              Take timed mock tests and check
              your performance.
            </p>

            <button
              onClick={() => {
                window.location.href =
                  "/mock-test";
              }}
            >
              Take Test
            </button>

          </div>


          {/* Progress */}

          <div className="dashboard-card">

            <div className="dashboard-icon">
              📊
            </div>

            <h2>
              My Progress
            </h2>

            <p>
              Track your scores, tests, and
              overall preparation progress.
            </p>

            <button
              onClick={() => {
                window.location.href =
                  "/progress";
              }}
            >
              View Progress
            </button>

          </div>


          {/* Resources */}

          <div className="dashboard-card">

            <div className="dashboard-icon">
              📚
            </div>

            <h2>
              Resources
            </h2>

            <p>
              Access useful placement
              preparation materials.
            </p>

            <button
              onClick={() => {
                window.location.href =
                  "/resources";
              }}
            >
              View Resources
            </button>

          </div>


          {/* Profile */}

          <div className="dashboard-card">

            <div className="dashboard-icon">
              👤
            </div>

            <h2>
              My Profile
            </h2>

            <p>
              View and manage your account
              information.
            </p>

            <button
              onClick={() => {
                window.location.href =
                  "/profile";
              }}
            >
              View Profile
            </button>

          </div>


          {/* Submission History */}

          <div className="dashboard-card">

            <div className="dashboard-icon">
              📋
            </div>

            <h2>
              Submission History
            </h2>

            <p>
              View your previous coding
              submissions and results.
            </p>

            <button
              onClick={() => {
                window.location.href =
                  "/submission-history";
              }}
            >
              View History
            </button>

          </div>


        </div>

      </main>

    </div>
  );
}

export default Dashboard;