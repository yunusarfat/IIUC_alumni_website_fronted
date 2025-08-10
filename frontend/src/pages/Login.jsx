import { useState } from "react";
// import axios from "axios";
import { useNavigate } from "react-router-dom"; // For routing in React apps
import { Link } from "react-router-dom";
import api from "../api"; // Import the configured axios instance



const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [loginError, setLoginError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.email) newErrors.email = "Email is required";
    else if (!/^\S+@\S+\.\S+$/.test(formData.email))
      newErrors.email = "Email is invalid";

    if (!formData.password) newErrors.password = "Password is required";
    else if (formData.password.length < 6)
      newErrors.password = "Password must be at least 6 characters";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

const handleSubmit = async (e) => {
  e.preventDefault();
  setLoginError("");

  if (!validateForm()) return;

  setIsLoading(true);

 try {
    const response = await api.post("login/", formData);
    console.log("Full response:", response.data); // Debug log

    // Handle both possible spellings
    const accessToken = response.data.access_token || response.data.access;
    const refreshToken = response.data.refresh_token || response.data.refresh;
    const studentId = response.data.student_id || response.data.stduent_id;

    if (!accessToken || !refreshToken || !studentId) {
      throw new Error("Missing authentication data in response");
    }

    // Store all values
    localStorage.setItem("access_token", accessToken);
    localStorage.setItem("refresh_token", refreshToken);
    localStorage.setItem("student_id", studentId);

    console.log("Stored tokens:", {  // Verify storage
      accessToken: localStorage.getItem("access_token"),
      refreshToken: localStorage.getItem("refresh_token"),
      studentId: localStorage.getItem("student_id")
    });

    navigate(`/userdash/${studentId}`);

  }catch (error) {
    console.error("Full error:", error);
    console.error("Error response data:", error.response?.data);
    console.error("Error status:", error.response?.status);

    setLoginError(
      error.response?.data?.detail ||
      error.response?.data?.message || 
      error.message ||
      "Login failed. Please try again."
    );
  } finally {
    setIsLoading(false);
  }
};

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-xl shadow-2xl p-8 sm:p-10 relative overflow-hidden">
          <div className="absolute -top-1 -left-10 w-55 h-45 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl opacity-70"></div>
          <div className="absolute -bottom-10 -right-10 w-55 h-55 bg-indigo-400 rounded-full mix-blend-multiply filter blur-xl opacity-70"></div>

          <div className="text-center mb-8">
            <h2 className="text-4xl font-extrabold  mb-2 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Welcome Back!
            </h2>
            <p className="text-gray-600 mt-3 text-lg">
              Ready to continue your journey?
            </p>
          </div>

          {loginError && (
            <div className="mb-6 p-4 bg-red-50 text-red-700 rounded-lg text-sm">
              {loginError}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Email Address
              </label>
              <div className="relative z-0">
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`block py-2.5 px-0 w-full text-gray-900 bg-transparent border-0 border-b-2 ${
                    errors.email ? "border-red-300" : "border-gray-300"
                  } appearance-none focus:outline-none focus:ring-0 focus:border-blue-600 peer`}
                  placeholder=" "
                />
                <label
                  htmlFor="email"
                  className="absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-blue-600 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6"
                >
                  Email Address
                </label>
                {errors.email && (
                  <p className="mt-1 text-sm text-red-600">{errors.email}</p>
                )}
              </div>
              {/* {errors.email && (
                <p className="mt-1 text-sm text-red-600">{errors.email}</p>
              )} */}
            </div>

            <div>
              <div className="flex justify-between items-center mb-1">
                <label
                  htmlFor="password"
                  className="block text-sm font-medium text-gray-700"
                >
                  Password
                </label>
                <a
                  href="/forgot-password"
                  className="text-sm text-blue-600 hover:text-blue-500"
                >
                  Forgot password?
                </a>
              </div>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className={`w-full px-4 py-3 rounded-lg border ${
                  errors.password ? "border-red-300" : "border-gray-300"
                } focus:outline-none focus:ring-2 focus:ring-blue-500`}
                placeholder="••••••••"
              />
              {errors.password && (
                <p className="mt-1 text-sm text-red-600">{errors.password}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className={`w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors ${
                isLoading ? "opacity-70 cursor-not-allowed" : ""
              }`}
            >
              {isLoading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          {/* <div className="mt-6 text-center text-sm">
            <p className="text-gray-600">
              Don't have an account?{" "}
              <a href="/register" className="font-medium text-blue-600 hover:text-blue-500">
                Sign in
              </a>
            </p>
          </div> */}
        </div>
      </div>
    </div>
  );
};

export default Login;
