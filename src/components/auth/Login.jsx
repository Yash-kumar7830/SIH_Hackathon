import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api"; // safeApi wrapper

const Login = () => {
  const navigate = useNavigate();
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!phone) {
      setError("Please enter your phone number");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const res = await api.post("/auth/login", { phone });
      localStorage.setItem("auth_token", res.data.token);

      alert("Login successful ✅");
      navigate("/HomeDashboard");
    } catch (err) {
      console.error("Login failed:", err);
      setError("Login failed. Using demo token.");
      localStorage.setItem("auth_token", "demo-jwt-token");
      navigate("/HomeDashboard");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-900 via-gray-900 to-gray-800 px-4">
      <div className="w-full max-w-md bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-8 sm:p-10 flex flex-col gap-8">
        <div className="flex flex-col items-center gap-2">
          <span className="bg-blue-600 rounded-full p-3">
            <svg width="32" height="32" fill="none" stroke="white" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M6.5 7.5A4.5 4.5 0 0 1 11 3a4.5 4.5 0 0 1 4.5 4.5v.5a4.5 4.5 0 0 1-9 0v-.5z"/>
              <rect x="3" y="14" width="18" height="7" rx="3.5"/>
            </svg>
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white text-center">Login</h2>
          <p className="text-gray-300 text-sm text-center">Enter your phone number to continue</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-white mb-2">
              Phone Number
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                <svg width="20" height="20" fill="none" stroke="white" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M22 16.92V19a2 2 0 0 1-2.18 2A19.86 19.86 0 0 1 3 5.18 2 2 0 0 1 5 3h2.09a2 2 0 0 1 2 1.72c.13 1.13.37 2.25.72 3.32a2 2 0 0 1-.45 2.11l-1.27 1.27a16 16 0 0 0 6.58 6.58l1.27-1.27a2 2 0 0 1 2.11-.45c1.07.35 2.19.59 3.32.72a2 2 0 0 1 1.72 2z"/>
                </svg>
              </span>
              <input
                id="phone"
                type="tel"
                placeholder="Enter your phone number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-lg bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                autoComplete="tel"
              />
            </div>
          </div>
          {error && (
            <div className="text-red-400 text-sm text-center">{error}</div>
          )}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 py-3 rounded-lg font-semibold hover:bg-blue-700 text-white transition disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {loading && (
              <svg className="animate-spin h-5 w-5 mr-2 text-white" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="white" strokeWidth="4" fill="none"/>
                <path className="opacity-75" fill="white" d="M4 12a8 8 0 018-8v8z"/>
              </svg>
            )}
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
        <div className="text-xs text-gray-400 text-center">
          By continuing, you agree to our Terms & Privacy Policy.
        </div>
      </div>
    </div>
  );
};

export default Login;