import axios from "axios";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Listbox } from "@headlessui/react";

const roles = ["BORROWER", "OFFICER", "ADMIN"];

const Login = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    role: "BORROWER",
    email: "",
    password: "",
  });

  const [notification, setNotification] = useState("");
  const [error, setError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const showNotification = (message, isError = false, durationMs = 5000) => {
    setNotification(message);
    setError(isError);
    setTimeout(() => setNotification(""), durationMs);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await axios.post("http://localhost:8080/api/auth/signin", formData);
      showNotification("Login successful! Redirecting...", false, 2000);
      setTimeout(() => {
        navigate("/otp", {
          state: {
            role: formData.role,
            email: formData.email,
          },
        });
      }, 1000);
    } catch (err) {
      const serverMsg =
        err.response?.data?.message ||
        (err.response?.status === 401
          ? "Login failed: Invalid credentials."
          : "Login failed. Please try again.");
      showNotification(serverMsg, true, 5000);
      setFormData((prev) => ({ ...prev, password: "" }));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col background-image">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-6 py-4 bg-white shadow-md sticky top-0 z-50">
        <span className="text-xl font-bold text-blue-700">Lendly</span>
        <div className="flex gap-6">
          <Link
            to="/"
            className="text-gray-700 hover:text-blue-600 font-medium mt-2"
          >
            Home
          </Link>
          <Link
            to="/support"
            className="text-gray-700 hover:text-blue-600 font-medium mt-2"
          >
            Support
          </Link>
          <Link
            to="/login"
            className="bg-blue-600 text-white px-4 py-2 rounded font-medium shadow hover:bg-blue-700 transition"
          >
            Login/Signup
          </Link>
        </div>
      </nav>

      {/* Notification */}
      {notification && (
        <div className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 w-full max-w-md px-4">
          <div
            className={`rounded-lg p-4 text-white shadow-lg flex items-center ${
              error ? "bg-red-500" : "bg-emerald-500"
            }`}
          >
            <svg
              className="h-6 w-6 mr-2 flex-shrink-0"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {error ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              )}
            </svg>
            <span className="flex-grow">{notification}</span>
            <button
              onClick={() => setNotification("")}
              className="ml-2 text-white hover:text-gray-200"
            >
              ✕
            </button>
          </div>
        </div>
      )}

      {/* Login Form */}
      <div className="flex flex-1 items-center justify-center">
        <div className="bg-white rounded-xl p-8 w-full max-w-md transition-all duration-300 border border-black/10
                     shadow-[0_22px_70px_rgba(0,0,0,0.55),0_8px_24px_rgba(0,0,0,0.35)]
                     hover:shadow-[0_28px_90px_rgba(0,0,0,0.65),0_10px_32px_rgba(0,0,0,0.45)]">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">
            Welcome Back
          </h2>
          <p className="text-center text-gray-500 mb-8">
            Sign in to your account
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Custom Role Dropdown */}
            <div className="z-10">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Login as
              </label>
              <Listbox
                value={formData.role}
                onChange={(value) => setFormData({ ...formData, role: value })}
              >
                <div className="relative">
                  {/* Button with extra rounded corners */}
                  <Listbox.Button className="w-full px-4 py-3 rounded-2xl border border-gray-300 text-left bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm transition">
                    {formData.role}
                  </Listbox.Button>

                  {/* Dropdown options with extra rounded corners */}
                  <Listbox.Options className="absolute w-full mt-2 bg-white border border-gray-300 rounded-2xl shadow-2xl z-10">
                    {roles.map((role) => (
                      <Listbox.Option
                        key={role}
                        value={role}
                        className={({ active }) =>
                          `cursor-pointer px-4 py-2 rounded-xl mx-2 my-1 transition ${
                            active
                              ? "bg-blue-100 text-blue-800"
                              : "text-gray-900"
                          }`
                        }
                      >
                        {role}
                      </Listbox.Option>
                    ))}
                  </Listbox.Options>
                </div>
              </Listbox>
            </div>

            {/* Email Field */}
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Email
              </label>
              <input
                id="email"
                type="email"
                name="email"
                placeholder="Enter your email"
                required
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-2xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Password Field */}
            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Password
              </label>
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Enter your password"
                required
                value={formData.password}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-2xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <div className="mt-2 flex items-center">
                <input
                  type="checkbox"
                  id="showPassword"
                  checked={showPassword}
                  onChange={() => setShowPassword(!showPassword)}
                  className="mr-2"
                />
                <label htmlFor="showPassword" className="text-sm text-gray-700">
                  Show Password
                </label>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className={`w-full py-3 px-4 rounded-lg font-semibold text-white transition duration-300 ${
                isLoading
                  ? "bg-blue-400 cursor-not-allowed"
                  : "bg-blue-600 hover:bg-blue-700"
              }`}
            >
              {isLoading ? (
                <div className="flex items-center justify-center">
                  <svg
                    className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.37 0 0 5.37 0 12h4zm2 5.29A7.96 7.96 0 014 12H0c0 3.04 1.13 5.82 3 7.94l3-2.65z"
                    ></path>
                  </svg>
                  Signing in...
                </div>
              ) : (
                "Log in"
              )}
            </button>

            {/* Signup Link */}
            <div className="text-center text-sm text-gray-600 mt-6">
              <p>
                Don't have an account?{" "}
                <button
                  type="button"
                  onClick={() => navigate("/signup")}
                  className="text-blue-600 hover:text-blue-800 font-medium hover:underline focus:outline-none"
                >
                  Register
                </button>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
