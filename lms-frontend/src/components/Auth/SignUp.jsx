import axios from "axios";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

import { Listbox } from "@headlessui/react";

const roles = ["BORROWER", "OFFICER", "ADMIN"];

const Signup = () => {
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "BORROWER" });
  const [message, setMessage] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState(""); 
  const [passwordStrength, setPasswordStrength] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const validatePassword = (password) =>
    /^(?=.*[0-9])(?=.*[!@#$%^&*])[A-Za-z0-9!@#$%^&*]{8,}$/.test(password);

  const getPasswordStrength = (password) => {
    if (password.length < 8) return "Too short";
    let strength = 0;
    if (/[A-Z]/.test(password)) strength++;
    if (/[a-z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[!@#$%^&*]/.test(password)) strength++;
    if (strength <= 2) return "Weak";
    if (strength === 3) return "Medium";
    if (strength === 4) return "Strong";
    return "";
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));

    if (name === "email") {
      setEmailError(validateEmail(value) ? "" : "Invalid email format");
    }
    if (name === "password") {
      setPasswordError(
        validatePassword(value)
          ? ""
          : "Password must be at least 8 characters, include a number and a special character"
      );
      setPasswordStrength(getPasswordStrength(value));
    }
  };

  const flashMessage = (text, ms = 4000) => {
    setMessage(text);
    if (ms > 0) setTimeout(() => setMessage(""), ms);
  };

  const handleSignup = async (e) => {
    e.preventDefault();

    if (!validateEmail(form.email)) {
      setEmailError("Invalid email format");
      flashMessage("Signup failed: Invalid email format", 4000);
      return;
    }
    if (!validatePassword(form.password)) {
      setPasswordError("Password must be at least 8 characters, include a number and a special character");
      flashMessage("Signup failed: Weak password", 4000);
      return;
    }

    setIsLoading(true);
    try {
      const res = await axios.post("http://localhost:8080/api/auth/signup", form);

      // Officer email constraint error handling
      if (
        typeof res.data === "string" &&
        (
          res.data.toLowerCase().includes("admin already exists") ||
          res.data.toLowerCase().includes("only one admin") ||
          res.data.toLowerCase().includes("email is already registered") ||
          res.data.toLowerCase().includes("email already exists") ||
          res.data.toLowerCase().includes("not authorized to register as a loan officer")
        )
      ) {
        flashMessage("Signup failed: " + res.data, 5000);
        // Do NOT navigate to login
      } else if (
        typeof res.data === "string" &&
        res.data.toLowerCase().includes("success")
      ) {
        flashMessage(res.data || "Signup successful", 2000);
        localStorage.setItem("userName", form.name);
        setTimeout(() => navigate("/login"), 1000);
      } else {
        flashMessage("Signup failed: " + res.data, 5000);
        // Do NOT navigate to login
      }
    } catch (err) {
      const errorMsg = err.response?.data || "Signup failed";
      flashMessage("Signup failed: " + errorMsg, 5000);
      // Do NOT navigate to login
    } finally {
      setIsLoading(false);
    }
  };

  // Only show green for actual success
  const success = message && message.toLowerCase().includes("success");

  return (
    <div className="min-h-screen background-image">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-6 py-4 bg-white shadow-md sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <span className="text-xl font-bold text-blue-700">Lendly</span>
        </div>
        <div className="flex gap-6">
          <Link to="/" className="text-gray-700 hover:text-blue-600 font-medium mt-2">
            Home
          </Link>
          <Link to="/support" className="text-gray-700 hover:text-blue-600 font-medium mt-2">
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

      {/* Toast Notification */}
      {message && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-full max-w-md px-4">
          <div
            className={`rounded-lg p-4 text-white shadow-lg flex items-center ${
              success ? "bg-emerald-500" : "bg-red-500"
            }`}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6 mr-2 flex-shrink-0"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {success ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              )}
            </svg>
            <span className="flex-grow">{message}</span>
            <button onClick={() => setMessage("")} className="ml-2 text-white hover:text-gray-200">
              ✕
            </button>
          </div>
        </div>
      )}

      {/* Signup Form */}
      <div className="flex items-center justify-center p-4 min-h-[calc(100vh-80px)]">
        <div
          className="bg-white rounded-xl p-8 w-full max-w-md transition-all duration-300 border border-black/10
                     shadow-[0_22px_70px_rgba(0,0,0,0.55),0_8px_24px_rgba(0,0,0,0.35)]
                     hover:shadow-[0_28px_90px_rgba(0,0,0,0.65),0_10px_32px_rgba(0,0,0,0.45)]"
        >
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">Create your account</h2>
          <p className="text-center text-gray-500 mb-8">Sign up to get started</p>

          <form onSubmit={handleSignup} className="space-y-5">
            {/* Role */}
            <div className="z-10">
                         <label className="block text-sm font-medium text-gray-700 mb-1">
                           Role
                         </label>
                         <Listbox
                           value={form.role}
                           onChange={(value) => setForm({ ...form, role: value })}
                         >
                           <div className="relative">
                             {/* Button with extra rounded corners */}
                             <Listbox.Button className="w-full px-4 py-3 rounded-2xl border border-gray-300 text-left bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm transition">
                               {form.role}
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
            {/* Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-2xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                placeholder="Enter your name"
                required
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-2xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                placeholder="Enter your email"
                required
              />
              {emailError && <p className="text-red-600 text-xs mt-1">{emailError}</p>}
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={form.password}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-2xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                placeholder="Enter your password"
                required
              />
              <div className="mt-2 flex items-center">
                <input
                  type="checkbox"
                  id="showPassword"
                  checked={showPassword}
                  onChange={() => setShowPassword(!showPassword)}
                  className="mr-2"
                />
                <label htmlFor="showPassword" className="text-sm text-gray-700">Show Password</label>
              </div>
              {passwordError && <p className="text-red-600 text-xs mt-1">{passwordError}</p>}
              {form.password && (
                <div className="mt-1">
                  <span
                    className={`text-xs font-semibold px-2 py-1 rounded ${
                      passwordStrength === "Strong"
                        ? "bg-green-100 text-green-700"
                        : passwordStrength === "Medium"
                        ? "bg-yellow-100 text-yellow-700"
                        : passwordStrength === "Weak"
                        ? "bg-red-100 text-red-700"
                        : "bg-gray-100 text-gray-700"
                    }`}
                  >
                    Password strength: {passwordStrength}
                  </span>
                </div>
              )}
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className={`w-full py-3 px-4 rounded-lg font-semibold text-white transition duration-300 ${
                isLoading ? "bg-blue-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"
              }`}
            >
              {isLoading ? "Creating account..." : "Sign Up"}
            </button>
          </form>

          <div className="text-center text-sm text-gray-600 mt-6 space-y-3">
            <p>
              Already have an account?{" "}
              <button
                type="button"
                onClick={() => navigate("/login")}
                className="text-blue-600 hover:text-blue-800 font-medium hover:underline focus:outline-none"
              >
                Login
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;