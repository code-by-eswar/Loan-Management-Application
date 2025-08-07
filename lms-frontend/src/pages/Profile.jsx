import axios from "axios";
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const userName = localStorage.getItem("userName") || "User";

  const [user, setUser] = useState({ name: "", email: "" });
  const [editMode, setEditMode] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // Handle outside click for dropdown
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Fetch user profile
  useEffect(() => {
    (async () => {
      try {
        const res = await axios.get("http://localhost:8080/api/user/profile", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUser({ name: res.data.name, email: res.data.email });
      } catch (err) {
        console.error("Error fetching user data:", err);
        setError("Failed to fetch user details.");
      }
    })();
  }, [token]);

  // Update profile
  const handleSave = async () => {
    try {
      if (!user.name.trim()) {
        setError("Name cannot be empty.");
        return;
      }

      await axios.put(
        "http://localhost:8080/api/user/profile",
        {
          name: user.name.trim(),
          password: password.trim() || undefined,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setEditMode(false);
      setPassword("");
      setShowPassword(false);
      setError("");
    } catch (err) {
      console.error("Update failed:", err.response?.data);
      setError(
        err.response?.data?.message || "Failed to update profile or password."
      );
    }
  };

  // 🔁 Role-based dashboard redirection
  const goToDashboard = () => {
    const role = localStorage.getItem("role");
    if (role === "ADMIN") navigate("/admindashboard");
    else if (role === "OFFICER") navigate("/loanofficerdashboard");
    else navigate("/userdashboard");
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Navbar */}
      <nav className="w-full bg-white shadow-md py-4 px-8 flex items-center justify-between">
        <span
          className="text-2xl font-extrabold text-blue-700 tracking-wide cursor-pointer"
          onClick={() => navigate("/")}
        >
          LoanMS
        </span>
        <div className="flex items-center gap-4 relative" ref={dropdownRef}>
          <button
            className="flex items-center gap-2 focus:outline-none"
            onClick={() => setDropdownOpen((prev) => !prev)}
          >
            <span className="text-gray-700 font-medium">{userName}</span>
            <img
              src={`https://ui-avatars.com/api/?name=${encodeURIComponent(
                userName
              )}&background=2563eb&color=fff`}
              alt="User Avatar"
              className="w-10 h-10 rounded-full border-2 border-blue-200"
            />
          </button>
          {dropdownOpen && (
            <div className="absolute right-0 top-full mt-2 w-40 bg-white border rounded-lg shadow-lg z-50">
              <button
                className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-blue-50 rounded-t-lg"
                onClick={() => {
                  setDropdownOpen(false);
                  goToDashboard();
                }}
              >
                Dashboard
              </button>
              <button
                className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-blue-50 rounded-b-lg"
                onClick={() => {
                  localStorage.clear();
                  navigate("/login");
                }}
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </nav>

      {/* Main */}
      <main className="flex-1 flex flex-col items-center justify-center w-full">
        <div className="w-full max-w-5xl bg-white rounded-2xl shadow-lg p-10 mt-8 mb-8">
          <div className="flex flex-col md:flex-row items-center justify-between mb-10 gap-6">
            <div className="flex items-center gap-6">
              <img
                src={`https://ui-avatars.com/api/?name=${encodeURIComponent(
                  user.name || "User"
                )}&background=2563eb&color=fff`}
                alt="Avatar"
                className="w-20 h-20 rounded-full border-2 border-blue-300"
              />
              <div>
                <h2 className="text-2xl font-semibold text-gray-800">
                  {user.name || "User"}
                </h2>
              </div>
            </div>
            {!editMode && (
              <button
                onClick={() => setEditMode(true)}
                className="bg-blue-500 text-white px-6 py-2 rounded-full font-medium"
              >
                Edit
              </button>
            )}
          </div>

          <h3 className="text-xl font-medium text-gray-600 mb-6">
            Personal Details
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Name */}
            <div>
              <label className="block text-base text-gray-600 mb-1">
                Full Name
              </label>
              <input
                type="text"
                value={user.name}
                onChange={(e) => setUser({ ...user, name: e.target.value })}
                className={`w-full px-4 py-3 border rounded-lg text-lg ${
                  !editMode
                    ? "bg-gray-100"
                    : "focus:outline-none focus:ring-2 focus:ring-blue-400"
                }`}
                disabled={!editMode}
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-base text-gray-600 mb-1">
                Email ID
              </label>
              <input
                type="email"
                value={user.email}
                disabled
                className="w-full px-4 py-3 border rounded-lg text-lg bg-gray-100"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-base text-gray-600 mb-1">
                New Password
              </label>
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`w-full px-4 py-3 border rounded-lg text-lg ${
                  !editMode
                    ? "bg-gray-100"
                    : "focus:outline-none focus:ring-2 focus:ring-blue-400"
                }`}
                placeholder="Enter new password"
                disabled={!editMode}
              />
              {editMode && (
                <div className="mt-2 flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="showPassword"
                    checked={showPassword}
                    onChange={() => setShowPassword((prev) => !prev)}
                    className="cursor-pointer"
                  />
                  <label
                    htmlFor="showPassword"
                    className="text-sm text-gray-600 cursor-pointer"
                  >
                    Show Password
                  </label>
                </div>
              )}
              <p className="text-xs text-gray-400 mt-1">
                Leave blank to keep your current password
              </p>
            </div>
          </div>

          {/* Buttons */}
          {editMode && (
            <div className="flex justify-center mt-10 gap-4">
              <button
                onClick={handleSave}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg text-lg font-semibold"
              >
                Save Changes
              </button>
              <button
                onClick={() => {
                  setEditMode(false);
                  setPassword("");
                  setError("");
                  setShowPassword(false);
                }}
                className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-8 py-3 rounded-lg text-lg font-semibold"
              >
                Cancel
              </button>
            </div>
          )}

          {/* Error message */}
          {error && <p className="text-red-600 mt-6 text-lg">{error}</p>}
        </div>
      </main>
    </div>
  );
};

export default Profile;