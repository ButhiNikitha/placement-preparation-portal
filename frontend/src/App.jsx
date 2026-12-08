import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";

import Dashboard from "./pages/Dashboard";
import Aptitude from "./pages/Aptitude";
import MockTest from "./pages/MockTest";
import Progress from "./pages/Progress";
import CodingPractice from "./pages/CodingPractice";
import SubmissionHistory from "./pages/SubmissionHistory";
import Resources from "./pages/Resources";
import ResourceDetails from "./pages/ResourceDetails";
import Profile from "./pages/Profile";

import AdminDashboard from "./pages/AdminDashboard";
import AdminAptitude from "./pages/AdminAptitude";
import AdminMockTest from "./pages/AdminMockTest";
import AdminCodingProblems from "./pages/AdminCodingProblems";
import AdminUsers from "./pages/AdminUsers";

import ProtectedRoute from "./pages/ProtectedRoute";

import "./App.css";


/* =========================================================
   HOME PAGE
========================================================= */

function Home() {
  return (
    <div className="home-page">

      {/* =====================================================
          NAVBAR
      ===================================================== */}

      <header className="navbar">

        <Link to="/" className="logo">
          Prep<span>Portal</span>
        </Link>

        <nav className="nav-links">

          <Link to="/">
            Home
          </Link>

          <Link to="/login">
            Practice
          </Link>

          <Link to="/login">
            Mock Tests
          </Link>

          <Link to="/login">
            Resources
          </Link>

        </nav>

        <div className="auth-buttons">

          <Link
            to="/login"
            className="login-btn"
          >
            Login
          </Link>

          <Link
            to="/register"
            className="register-btn"
          >
            Register
          </Link>

        </div>

      </header>


      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="hero">

        <div className="hero-content">

          <p className="hero-small-title">
            YOUR PLACEMENT JOURNEY STARTS HERE
          </p>

          <h1>
            Prepare Smart.
            <br />
            <span>Get Placed.</span>
          </h1>

          <p className="hero-description">
            Practice aptitude, coding, and mock tests
            in one place. Track your progress and
            become placement ready.
          </p>

          <div className="hero-buttons">

            <Link
              to="/login"
              className="primary-btn"
            >
              Start Practicing
            </Link>

            <Link
              to="/login"
              className="secondary-btn"
            >
              Take a Mock Test
            </Link>

          </div>


          {/* =================================================
              HOME PROGRESS PREVIEW
          ================================================= */}

          <div className="home-progress-card">

            <div className="home-progress-header">

              <div className="home-progress-icon">
                📊
              </div>

              <div>
                <h2>
                  Your Progress
                </h2>

                <p>
                  Sign in to track your personal progress.
                </p>
              </div>

            </div>

            <div className="home-progress-stats">

              <div>
                <strong>72%</strong>
                <span>Overall</span>
              </div>

              <div>
                <strong>48</strong>
                <span>Questions</span>
              </div>

              <div>
                <strong>12</strong>
                <span>Tests</span>
              </div>

              <div>
                <strong>8</strong>
                <span>Topics</span>
              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          FEATURES
      ===================================================== */}

      <section className="features-section">

        <p className="section-small-title">
          WHAT WE OFFER
        </p>

        <h2 className="section-title">
          Everything You Need for Placements
        </h2>

        <p className="section-subtitle">
          Prepare for campus placements with
          practice, tests, coding, and learning resources.
        </p>


        <div className="features-grid">

          {/* Aptitude */}

          <div className="feature-card">

            <div className="feature-icon">
              🧠
            </div>

            <h3>
              Aptitude Practice
            </h3>

            <p>
              Practice quantitative aptitude,
              logical reasoning, and verbal ability.
            </p>

            <Link to="/login">
              Practice Now →
            </Link>

          </div>


          {/* Coding */}

          <div className="feature-card">

            <div className="feature-icon">
              💻
            </div>

            <h3>
              Coding Practice
            </h3>

            <p>
              Solve coding problems and improve
              your programming skills.
            </p>

            <Link to="/login">
              Start Coding →
            </Link>

          </div>


          {/* Mock Tests */}

          <div className="feature-card">

            <div className="feature-icon">
              📝
            </div>

            <h3>
              Mock Tests
            </h3>

            <p>
              Take mock tests and check your
              placement preparation.
            </p>

            <Link to="/login">
              Take Test →
            </Link>

          </div>


          {/* Progress */}

          <div className="feature-card">

            <div className="feature-icon">
              📊
            </div>

            <h3>
              Track Progress
            </h3>

            <p>
              Monitor your scores and understand
              your preparation progress.
            </p>

            <Link to="/login">
              View Progress →
            </Link>

          </div>


          {/* Resources */}

          <div className="feature-card">

            <div className="feature-icon">
              📚
            </div>

            <h3>
              Learning Resources
            </h3>

            <p>
              Access useful resources for
              placement preparation.
            </p>

            <Link to="/login">
              Explore Resources →
            </Link>

          </div>


          {/* Profile */}

          <div className="feature-card">

            <div className="feature-icon">
              👤
            </div>

            <h3>
              Student Profile
            </h3>

            <p>
              Manage your account and view
              your preparation information.
            </p>

            <Link to="/login">
              View Profile →
            </Link>

          </div>

        </div>

      </section>


      {/* =====================================================
          FOOTER
      ===================================================== */}

      <footer className="footer">
        <p>
          © 2026 PrepPortal. Placement Preparation Portal.
        </p>
      </footer>

    </div>
  );
}


/* =========================================================
   APP
========================================================= */

function App() {
  return (
    <BrowserRouter>

      <Routes>

        {/* =================================================
            PUBLIC ROUTES
        ================================================= */}

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />


        {/* =================================================
            STUDENT ROUTES
        ================================================= */}

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute allowedRole="STUDENT">
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/aptitude"
          element={
            <ProtectedRoute allowedRole="STUDENT">
              <Aptitude />
            </ProtectedRoute>
          }
        />

        <Route
          path="/mock-test"
          element={
            <ProtectedRoute allowedRole="STUDENT">
              <MockTest />
            </ProtectedRoute>
          }
        />

        <Route
          path="/progress"
          element={
            <ProtectedRoute allowedRole="STUDENT">
              <Progress />
            </ProtectedRoute>
          }
        />

        <Route
          path="/coding"
          element={
            <ProtectedRoute allowedRole="STUDENT">
              <CodingPractice />
            </ProtectedRoute>
          }
        />

        <Route
          path="/submission-history"
          element={
            <ProtectedRoute allowedRole="STUDENT">
              <SubmissionHistory />
            </ProtectedRoute>
          }
        />

        <Route
          path="/resources"
          element={
            <ProtectedRoute allowedRole="STUDENT">
              <Resources />
            </ProtectedRoute>
          }
        />

        <Route
          path="/resource-details"
          element={
            <ProtectedRoute allowedRole="STUDENT">
              <ResourceDetails />
            </ProtectedRoute>
          }
        />

        <Route
          path="/profile"
          element={
            <ProtectedRoute allowedRole="STUDENT">
              <Profile />
            </ProtectedRoute>
          }
        />


        {/* =================================================
            ADMIN ROUTES
        ================================================= */}

        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRole="ADMIN">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/aptitude"
          element={
            <ProtectedRoute allowedRole="ADMIN">
              <AdminAptitude />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/mock-test"
          element={
            <ProtectedRoute allowedRole="ADMIN">
              <AdminMockTest />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/coding"
          element={
            <ProtectedRoute allowedRole="ADMIN">
              <AdminCodingProblems />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/users"
          element={
            <ProtectedRoute allowedRole="ADMIN">
              <AdminUsers />
            </ProtectedRoute>
          }
        />


        {/* =================================================
            404 PAGE
        ================================================= */}

        <Route
          path="*"
          element={
            <div className="not-found-page">

              <div className="not-found-card">

                <div className="not-found-number">
                  404
                </div>

                <h1>
                  Page Not Found
                </h1>

                <p>
                  The page you are looking for
                  does not exist.
                </p>

                <Link
                  to="/"
                  className="primary-btn"
                >
                  Go Home
                </Link>

              </div>

            </div>
          }
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;