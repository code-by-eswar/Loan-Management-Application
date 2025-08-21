import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import TotalLoanApplications from "./TotalLoanApplications";
import PendingReviews from "./PendingReviews";
import VerifiedApplications from "./VerifiedApplications";
import Analytics from "./Analytics";
import CibilScore from "./CibilScore";

// Sidebar items (officer-centric)
const sidebarItems = [
  { key: "dashboard", label: "Dashboard" },
  { key: "total-loan-applications", label: "Total Loan Applications" },
  { key: "pending-reviews", label: "Pending Reviews" },
  { key: "verified-applications", label: "Verified Applications" },
  { key: "cibil-score", label: "CIBIL Score" },
];

const sectionComponents = {
  "dashboard": (userName) => (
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
  ),
  "total-loan-applications": () => <TotalLoanApplications />,
  "pending-reviews": () => <PendingReviews />,
  "verified-applications": () => <VerifiedApplications />,
  "cibil-score": () => <CibilScore />,
};

const LoanOfficerDashboard = () => {
  const navigate = useNavigate();
  const { section } = useParams();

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

  //handle logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  // Use section from URL, default to "dashboard"
  const activeSection = section && sectionComponents[section] ? section : "dashboard";

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Top Navbar */}
      <nav className="flex items-center justify-between px-8 py-4 bg-white shadow-md">
        <span className="text-2xl font-extrabold text-blue-700 tracking-wide">
          Lendly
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
        {/* Sidebar */}
        <aside className="hidden md:flex flex-col w-60 bg-white border-r shadow-sm py-8 px-4">
          <nav className="flex flex-col gap-4">
            {sidebarItems.map((item) => (
              <button
                key={item.key}
                onClick={() => navigate(`/loanofficerdashboard/${item.key}`)}
                className={`flex items-center px-4 py-2 rounded-lg text-gray-700 hover:bg-blue-50 hover:text-blue-700 font-medium transition ${activeSection === item.key ? "bg-blue-50 text-blue-700" : ""}`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-4 md:p-8 overflow-y-auto">
          {activeSection === "dashboard"
            ? sectionComponents["dashboard"](userName)
            : sectionComponents[activeSection]
              ? sectionComponents[activeSection]()
              : (
                <div className="text-gray-600 mt-4">
                  This section is under construction.
                </div>
              )
          }
        </main>
      </div>
    </div>
  );
};

export default LoanOfficerDashboard;
