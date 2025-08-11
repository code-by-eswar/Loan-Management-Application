import React, { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import LoanStatus from "./LoanStatus"; // ✅ Make sure this exists
import ApplyLoan from "../Loans/ApplyLoan";

import ViewLoans from "../Loans/LoanProductsList";

const navLinks = [
  { label: "Dashboard" },
  { label: "Apply Loan" },
  { label: "Loan Status" },
  { label: "View Loans" },
  { label: "EMI Schedule" },
  { label: "Penalties" },
  { label: "Download Summary" },
];

const UserDashboard = () => {
  const navigate = useNavigate();
  let userName = localStorage.getItem("userName") || "User";
  if (userName.length > 0) {
    userName = userName.charAt(0).toUpperCase() + userName.slice(1);
  }

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const [selectedTab, setSelectedTab] = useState("Dashboard");

  React.useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");

  };


  const renderContent = () => {
    switch (selectedTab) {
      case "Dashboard":
        return (
          <section className="bg-gradient-to-r from-blue-100 to-indigo-100 rounded-xl p-6 md:p-10 mb-8 shadow">
            <h2 className="text-2xl md:text-3xl font-bold text-blue-800 mb-2">
              Welcome, {userName}!
            </h2>
            <p className="text-gray-700 text-lg">
              Here's a quick overview of your loan management dashboard.
            </p>
          </section>
        );
      case "Apply Loan":
        return <ApplyLoan />;
      case "Loan Status":
        return <LoanStatus />;
      case "View Loans":
        return <ViewLoans />;
      default:
        return (
          <div className="text-gray-600 mt-4">
            This section is under construction.
          </div>
        );
    }
  };



  };




  };




  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Top Navbar */}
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
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => setSelectedTab(link.label)}
                className={`flex items-center px-4 py-2 rounded-lg font-medium transition ${
                  selectedTab === link.label
                    ? "bg-blue-100 text-blue-800"
                    : "text-gray-700 hover:bg-blue-50 hover:text-blue-700"
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-4 md:p-8 overflow-y-auto">

          {/* Welcome Banner */}


          <section className="bg-gradient-to-r from-blue-100 to-indigo-100 rounded-xl p-6 md:p-10 mb-8 shadow">
            <h2 className="text-2xl md:text-3xl font-bold text-blue-800 mb-2">
              Welcome, {userName}!
            </h2>
            <p className="text-gray-700 text-lg">
              Here's a quick overview of your loan management dashboard.
            </p>
          </section>




       



          <section className="bg-gradient-to-r from-blue-100 to-indigo-100 rounded-xl p-6 md:p-10 mb-8 shadow">
            <h2 className="text-2xl md:text-3xl font-bold text-blue-800 mb-2">
              Welcome, {userName}!
            </h2>
            <p className="text-gray-700 text-lg">
              Here's a quick overview of your loan management dashboard.
            </p>
          </section>



          <section className="bg-gradient-to-r from-blue-100 to-indigo-100 rounded-xl p-6 md:p-10 mb-8 shadow">
            <h2 className="text-2xl md:text-3xl font-bold text-blue-800 mb-2">
              Welcome, {userName}!
            </h2>
            <p className="text-gray-700 text-lg">
              Here's a quick overview of your loan management dashboard.
            </p>
          </section>


          {/* Main content area intentionally left empty for now */}

          {renderContent()}

        </main>
      </div>
    </div>
  );
};

export default UserDashboard;
