import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const AdminProtectedRoute = ({ children }) => {
  const navigate = useNavigate();

  useEffect(() => {
    const validateAuth = async () => {
      const accessToken = localStorage.getItem("access_token");
      const refreshToken = localStorage.getItem("refresh_token");

      // No tokens? Redirect to admin login
      if (!accessToken || !refreshToken) {
        navigate("/adminlogin");
        return;
      }

      // We assume token is valid, let axios interceptor handle actual refresh
    };

    validateAuth();
  }, [navigate]);

  return children;
};

export default AdminProtectedRoute;
