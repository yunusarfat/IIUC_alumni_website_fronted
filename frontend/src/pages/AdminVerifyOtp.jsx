import { useState } from "react";
import axios from "axios";
import { useNavigate, useLocation } from "react-router-dom";

const AdminVerifyOtp = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [formData, setFormData] = useState({
    username: "",
    otp: "",
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [verifyError, setVerifyError] = useState("");
  
  // Pre-fill email if coming from registration
  const emailFromRoute = location.state?.email || "";

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.username) newErrors.username = "Username is required";
    if (!formData.otp) newErrors.otp = "OTP is required";
    else if (!/^\d{6}$/.test(formData.otp)) newErrors.otp = "OTP must be 6 digits";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setVerifyError("");

    if (!validateForm()) return;

    setIsLoading(true);

    try {
      const response = await axios.post(
        "http://10.181.231.100:8000/apiadmin/admin/otp-verify/", 
        {
          username: formData.username,
          otp: formData.otp
        }
      );

      // On successful verification
      if (response.data.access_token) {
        localStorage.setItem("access_token", response.data.access_token);
        localStorage.setItem("refresh_token", response.data.refresh_token);
        navigate("/admindash"); // Changed to admin dashboard route
      } else {
        navigate("/admin/login"); // Changed to admin login route
      }
    } catch (error) {
      setVerifyError(
        error.response?.data?.msg || 
        "Verification failed. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-xl shadow-2xl p-8 sm:p-10">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-2 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Admin OTP Verification
            </h2>
            <p className="text-gray-600">
              Enter the 6-digit code sent to your email
            </p>
            {emailFromRoute && (
              <p className="text-sm text-gray-500 mt-2">
                (Sent to: {emailFromRoute})
              </p>
            )}
          </div>

          {verifyError && (
            <div className="mb-6 p-4 bg-red-50 text-red-700 rounded-lg text-sm">
              {verifyError}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label 
                htmlFor="username" 
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Username *
              </label>
              <input
                type="text"
                id="username"
                name="username"
                value={formData.username}
                onChange={handleChange}
                className={`w-full px-4 py-3 rounded-lg border ${
                  errors.username ? "border-red-300" : "border-gray-300"
                } focus:outline-none focus:ring-2 focus:ring-blue-500`}
                placeholder="Enter your username"
              />
              {errors.username && (
                <p className="mt-1 text-sm text-red-600">{errors.username}</p>
              )}
            </div>

            <div>
              <label 
                htmlFor="otp" 
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                OTP Code *
              </label>
              <input
                type="text"
                id="otp"
                name="otp"
                value={formData.otp}
                onChange={handleChange}
                maxLength="6"
                className={`w-full px-4 py-3 rounded-lg border ${
                  errors.otp ? "border-red-300" : "border-gray-300"
                } focus:outline-none focus:ring-2 focus:ring-blue-500`}
                placeholder="Enter 6-digit OTP"
              />
              {errors.otp && (
                <p className="mt-1 text-sm text-red-600">{errors.otp}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className={`w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors ${
                isLoading ? "opacity-70 cursor-not-allowed" : ""
              }`}
            >
              {isLoading ? "Verifying..." : "Verify OTP"}
            </button>
          </form>

          <div className="mt-6 text-center text-sm">
            <p className="text-gray-600">
              Didn't receive code?{" "}
              <button 
                className="font-medium text-blue-600 hover:text-blue-500"
                onClick={() => alert("Resend OTP functionality to be implemented")}
              >
                Resend OTP
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminVerifyOtp;