import React, { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import LoanStatus from "./LoanStatus";

import ApplyLoan from "./ApplyLoan"; // ✅ NEW: Import ApplyLoan
import EMISchedule from "../EMI/EMISchedule";

const navLinks = [
  { label: "Dashboard" },
  { label: "Apply Loan" },
  { label: "Loan Status" },
  { label: "EMI Schedule" },
  { label: "Penalties" },
  { label: "Download Summary" },

import ApplyLoan from "./ApplyLoan";
import axios from "axios";
import {
  HomeIcon,
  PlusCircleIcon,
  ClipboardListIcon,
  CalendarIcon,
  DownloadIcon,
} from "@heroicons/react/outline";

const STATUS_COLORS = {
  PENDING: "#fbbf24",
  REVIEWED: "#3b82f6",
  APPROVED: "#22c55e",
  REJECTED: "#ef4444",
};

const navLinks = [
  { label: "Dashboard", icon: <HomeIcon className="w-5 h-5" /> },
  { label: "Apply Loan", icon: <PlusCircleIcon className="w-5 h-5" /> },
  { label: "Loan Status", icon: <ClipboardListIcon className="w-5 h-5" /> },
  { label: "EMI Schedule", icon: <CalendarIcon className="w-5 h-5" /> },
  { label: "Download Summary", icon: <DownloadIcon className="w-5 h-5" /> },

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

  const [loans, setLoans] = useState([]);
  const [loadingLoans, setLoadingLoans] = useState(true);

  useEffect(() => {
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

  useEffect(() => {
    const fetchLoans = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await axios.get(
          "http://localhost:8080/api/user/loans",
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        setLoans(response.data);
      } catch (error) {
        console.error("Error fetching loans:", error);
      } finally {
        setLoadingLoans(false);
      }
    };
    fetchLoans();
  }, []);


  const statusCounts = ["PENDING", "REVIEWED", "APPROVED", "REJECTED"].map(
    (status) => ({
      name: status,
      count: loans.filter((loan) => loan.status === status).length,
      color: STATUS_COLORS[status],
    })
  );


  const renderContent = () => {
    switch (selectedTab) {
      case "Dashboard":
        return (
          <>
            <section className="bg-gradient-to-r from-blue-100 to-indigo-100 rounded-xl p-6 md:p-10 mb-8 shadow">
              <h2 className="text-2xl md:text-3xl font-bold text-blue-800 mb-2">
                Welcome, {userName}!
              </h2>
              <p className="text-gray-700 text-lg">
                Here's a quick overview of your loan management dashboard.
              </p>
            </section>

            {/* Summary cards */}
            <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
              {loadingLoans ? (
                <p className="text-gray-600 col-span-full">
                  Loading loan data...
                </p>
              ) : (
                statusCounts.map(({ name, count, color }) => (
                  <div
                    key={name}
                    className="bg-white rounded-lg shadow p-6 flex flex-col items-center"
                  >
                    <span className="text-4xl font-extrabold" style={{ color }}>
                      {count}
                    </span>
                    <span className="mt-2 uppercase font-semibold text-gray-600">
                      {name}
                    </span>
                  </div>
                ))
              )}
            </section>
          </>
        );
      case "Apply Loan":
        return <ApplyLoan />; // ✅ NEW: Load ApplyLoan tab
      case "Loan Status":

        return <LoanStatus />;
      case "EMI Schedule":
        return <EMISchedule />;

        return <LoanStatus loans={loans} />;

      default:
        return (
          <div className="text-gray-600 mt-4">
            This section is under construction.
          </div>
        );
    }
  };


  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };


  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-4 bg-white shadow-md sticky top-0 z-50">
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

      {/* Sidebar + Main Content */}
      <div className="flex flex-1 min-h-0">
        <aside className="hidden md:flex flex-col w-60 bg-white border-r shadow-sm py-8 px-4 sticky top-16 h-[calc(100vh-4rem)]">
          <nav className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => setSelectedTab(link.label)}
                className={`flex items-center gap-3 px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                  selectedTab === link.label
                    ? "bg-blue-100 text-blue-800 shadow-sm"
                    : "text-gray-700 hover:bg-blue-50 hover:text-blue-700"
                }`}
              >
                {link.icon}
                {link.label}
              </button>
            ))}
          </nav>
        </aside>

        <main className="flex-1 p-4 md:p-8 overflow-y-auto">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default UserDashboard;