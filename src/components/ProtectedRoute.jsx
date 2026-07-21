import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children, role }) => {
  const token = localStorage.getItem("token");

  const userRole = JSON.parse(localStorage.getItem("user"))?.role;
  const user = JSON.parse(localStorage.getItem("user"));

  if (!token || !user) return <Navigate to="/login" replace />;

  if (role && userRole !== role) {
    alert("Admin access only");
    return <Navigate to="/home" replace />;
  }

  return children;
};

export default ProtectedRoute;
