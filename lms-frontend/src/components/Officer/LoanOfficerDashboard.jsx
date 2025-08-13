import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import TotalLoanApplications from "./TotalLoanApplications";
import PendingReviews from "./PendingReviews";
import VerifiedApplications from "./VerifiedApplications";
import Analytics from "./Analytics";

// Sidebar items (officer-centric)
const sidebarItems = [
  { label: "Dashboard" },
  { label: "Total Loan Applications" },
  { label: "Pending Reviews" },
  { label: "Verified Applications" },
];

const LoanOfficerDashboard = () => {

  // Track which sidebar is selected
  const [selectedSidebar, setSelectedSidebar] = useState(sidebarItems[0].label);

  const navigate = useNavigate();

  //handle logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  // Get userName from localStorage, fallback to 'Officer'
  let userName = localStorage.getItem("userName") || "Officer";
  if (userName.length > 0) {
    userName = userName.charAt(0).toUpperCase() + userName.slice(1);
  }

  // Dropdown like User/Admin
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


  const handleItemClick = (route) => {
    setSelectedSidebar(route);
    if (route === "Analytics") {
      // Dispatch custom event to refresh analytics
      window.dispatchEvent(new Event("officer-analytics-refresh"));
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Top Navbar (same UI as User/Admin) */}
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
              alt="Officer Avatar"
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
        {/* Sidebar (same styling as User/Admin) */}
        <aside className="hidden md:flex flex-col w-60 bg-white border-r shadow-sm py-8 px-4">
          <nav className="flex flex-col gap-4">
            {sidebarItems.map((item) => (
              <button
                key={item.label}
                onClick={() => handleItemClick(item.label)}
                className={`flex items-center px-4 py-2 rounded-lg text-gray-700 hover:bg-blue-50 hover:text-blue-700 font-medium transition ${selectedSidebar === item.label ? "bg-blue-50 text-blue-700" : ""}`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </aside>

        {/* Main Content (same welcome banner style) */}
        <main className="flex-1 p-4 md:p-8 overflow-y-auto">
          {selectedSidebar === "Dashboard" && (
            <>
              <section className="bg-gradient-to-r from-blue-100 to-indigo-100 rounded-xl p-6 md:p-10 mb-8 shadow animate-fade-in">
                <h2 className="text-2xl md:text-3xl font-bold text-blue-800 mb-2">
                  Welcome, {userName}!
                </h2>
                <p className="text-gray-700 text-lg">
                  Here’s a quick overview of your officer dashboard.
                </p>
              </section>
              <Analytics />
            </>
          )}
          {selectedSidebar === "Total Loan Applications" ? (
            <>
              <TotalLoanApplications />
            </>
          ) : null}
          {selectedSidebar === "Pending Reviews" && <PendingReviews />}
          {selectedSidebar === "Verified Applications" && <VerifiedApplications />}
          {/* Analytics is now part of Dashboard, not a separate sidebar item */}
        </main>
      </div>
    </div>
  );
};

export default LoanOfficerDashboard;
