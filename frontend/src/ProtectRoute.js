import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom";
// import api from "./api";

const ProtectedRoute = ({ children }) => {
  const navigate = useNavigate();
  const { studentId } = useParams();
  const storedStudentId = localStorage.getItem("student_id");

  useEffect(() => {
    const validateAuth = async () => {
      const accessToken = localStorage.getItem("access_token");
      const refreshToken = localStorage.getItem("refresh_token");

      // No tokens? Redirect to login immediately
      if (!accessToken || !refreshToken) {
        navigate("/login");
        return;
      }
      if (studentId && studentId !== storedStudentId) {
        navigate('/login')
        return
      }

      // Skip token validation and rely only on refresh token
      // (This assumes the access_token is valid if it exists)
      // If not, the axios interceptor will handle refreshing it later
    };

    validateAuth();
  }, [navigate, studentId, storedStudentId]);

  return children;
};

export default ProtectedRoute;
