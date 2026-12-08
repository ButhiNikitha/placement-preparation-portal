import { Navigate } from "react-router-dom";

function ProtectedRoute({ children, allowedRole }) {
  const storedUser = localStorage.getItem("user");

  // No user is logged in
  if (!storedUser) {
    return <Navigate to="/login" replace />;
  }

  let user;

  try {
    user = JSON.parse(storedUser);
  } catch (error) {
    console.error("Invalid user data:", error);

    localStorage.removeItem("user");

    return <Navigate to="/login" replace />;
  }

  // Check required role
  if (allowedRole && user.role !== allowedRole) {

    if (user.role === "ADMIN") {
      return <Navigate to="/admin" replace />;
    }

    return <Navigate to="/dashboard" replace />;
  }

  return children;
}

export default ProtectedRoute;
