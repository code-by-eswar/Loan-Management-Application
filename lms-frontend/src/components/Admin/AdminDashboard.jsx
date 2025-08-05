import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

const AdminDashboard = () => {
  const navigate = useNavigate();

  // --- Keep your existing logout logic ---
  const handleLogout = () => {
    localStorage.removeItem("token"); // your original logic
    navigate("/"); // your original logic
  };

  // Get userName from localStorage, fallback to 'Admin'
  let userName = localStorage.getItem("userName") || "Admin";
  if (userName.length > 0) {
    userName = userName.charAt(0).toUpperCase() + userName.slice(1);
  }

  // Dropdown (same behavior as UserDashboard)
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // --- Keep your existing sidebar items & click handler ---
  // Sidebar items with label and route
  const sidebarItems = [

    { label: "User Management", route: "/admin/users" },
    { label: "Loan Applications", route: "/admin/loans" },
    { label: "Document Verification", route: "/admin/documents" },
    { label: "Manage Loans", route: "/admin/manage-loans" },
    { label: "Transaction Logs", route: "/admin/transactions" }

    "Analytics & Reports",
    "Manage Loans",
    "User Management",
    "Loan Applications",
    "Transaction Logs",

  ];

  // Handle sidebar navigation and pass token as state
  const token = localStorage.getItem("token");
  const handleItemClick = (route) => {
    navigate(route, { state: { token } });
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Top Navbar (same UI as UserDashboard) */}
      <nav className="flex items-center justify-between px-8 py-4 bg-white shadow-md">
        <span className="text-2xl font-extrabold text-blue-700 tracking-wide">
          LoanMS
        </span>
        <div className="flex items-center gap-4 relative" ref={dropdownRef}>
          <button
            className="flex items-center gap-2 focus:outline-none"
            onClick={() => setDropdownOpen((open) => !open)}
          >
            <span className="text-gray-700 font-medium">{userName}</span>
            <img
              src={`https://ui-avatars.com/api/?name=${encodeURIComponent(
                userName
              )}&background=2563eb&color=fff`}
              alt="Admin Avatar"
              className="w-10 h-10 rounded-full border-2 border-blue-200"
            />
          </button>
          {dropdownOpen && (
            <div className="absolute right-0 top-full mt-2 w-40 bg-white border rounded-lg shadow-lg z-50">
              <button
                className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-blue-50 rounded-t-lg"
                onClick={() => {
                  setDropdownOpen(false);
                  navigate("/profile");
                }}
              >
                Profile
              </button>
              <button
                className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-blue-50 rounded-b-lg"
                onClick={handleLogout}
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </nav>

      <div className="flex flex-1 min-h-0">
        {/* Sidebar (same styling as UserDashboard) */}
        <aside className="hidden md:flex flex-col w-60 bg-white border-r shadow-sm py-8 px-4">
          <nav className="flex flex-col gap-4">
            {sidebarItems.map((item) => (
              <button
                key={item.label}
                onClick={() => handleItemClick(item.route)}
                className="flex items-center px-4 py-2 rounded-lg text-gray-700 hover:bg-blue-50 hover:text-blue-700 font-medium transition"
              >
                {item.label}
              </button>
            ))}
          </nav>
        </aside>

        {/* Main Content (same welcome banner UI as UserDashboard) */}
        <main className="flex-1 p-4 md:p-8 overflow-y-auto">
          <section className="bg-gradient-to-r from-blue-100 to-indigo-100 rounded-xl p-6 md:p-10 mb-8 shadow">
            <h2 className="text-2xl md:text-3xl font-bold text-blue-800 mb-2">
              Welcome, {userName}!
            </h2>
            <p className="text-gray-700 text-lg">
              Here’s a quick overview of your admin control panel.
            </p>
          </section>

          {/* Main content area intentionally left empty for now */}
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;
