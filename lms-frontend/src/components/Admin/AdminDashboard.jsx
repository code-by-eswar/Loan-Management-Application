import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import LoanStatus from "./LoanStatus";
import ManageLoans from "./ManageLoans";
import ManageUsers from "./ManageUsers";
import AdminSupportRequests from "./AdminSupportRequests";
import AuditLogs from "./AuditLogs";


const Dashboard = ({ counts }) => (
  <>
  <section className="bg-gradient-to-r from-blue-100 to-indigo-100 rounded-xl p-6 md:p-10 mb-8 shadow animate-fade-in">
    <h2 className="text-2xl md:text-3xl font-bold text-blue-800 mb-2">
      Welcome, Admin!
    </h2>
    <p className="text-gray-700 text-lg mb-4">
      Here’s a quick overview of your admin dashboard.
    </p>
  </section>
  <section>
    
    {/* Display counts */}
    <div className="flex flex-wrap gap-6 text-sm font-semibold justify-center">
  <div className="bg-white rounded-xl shadow-lg p-8 flex flex-col items-center w-36">
    <span className="text-gray-500 uppercase text-xs mb-1">Total Loans</span>
    <span className="text-3xl font-bold text-blue-700">{counts.total}</span>
  </div>

  <div className="bg-green-100 border border-green-300 rounded-xl shadow-lg p-8 flex flex-col items-center w-36">
    <span className="text-green-700 uppercase text-xs mb-1">Approved</span>
    <span className="text-3xl font-bold text-green-700">{counts.approved}</span>
  </div>

  <div className="bg-yellow-100 border border-yellow-300 rounded-xl shadow-lg p-8 flex flex-col items-center w-36">
    <span className="text-yellow-700 uppercase text-xs mb-1">Pending</span>
    <span className="text-3xl font-bold text-yellow-700">{counts.pending}</span>
  </div>

  <div className="bg-blue-100 border border-blue-300 rounded-xl shadow-lg p-8 flex flex-col items-center w-36">
    <span className="text-blue-700 uppercase text-xs mb-1">Reviewed</span>
    <span className="text-3xl font-bold text-blue-700">{counts.reviewed}</span>
  </div>

  <div className="bg-red-100 border border-red-300 rounded-xl shadow-lg p-8 flex flex-col items-center w-36">
    <span className="text-red-700 uppercase text-xs mb-1">Rejected</span>
    <span className="text-3xl font-bold text-red-700">{counts.rejected}</span>
  </div>
</div>

  </section>
  </>
);

const AdminDashboard = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  let userName = localStorage.getItem("userName") || "Admin";
  if (userName.length > 0) {
    userName = userName.charAt(0).toUpperCase() + userName.slice(1);
  }

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const [loans, setLoans] = useState([]);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");
  const axiosConfig = { headers: { Authorization: `Bearer ${token}` } };
  const BASE_URL = "http://localhost:8080/api/admin";

  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const fetchLoans = async () => {
      try {
        const res = await axios.get(`${BASE_URL}/loans`, axiosConfig);
        setLoans(res.data);
      } catch (err) {
        console.error("Failed to fetch loans:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchLoans();
  }, []);

  // Calculate loan status counts
  const total = loans.length;
  const approved = loans.filter(l => l.status === "APPROVED").length;
  const rejected = loans.filter(l => l.status === "REJECTED").length;
  const pending = loans.filter(l => l.status === "PENDING").length;
  const reviewed = loans.filter(l => l.status === "REVIEWED").length;

  const counts = { total, approved, rejected, pending, reviewed };

  const sidebarItems = [
<<<<<<< HEAD
  { label: "Dashboard", component: "Dashboard" },
  { label: "User Management", component: "ManageUsers" },
  { label: "Loan Applications", component: "LoanStatus" },
  { label: "Manage Loans", component: "ManageLoans" },
  { label: "Audit Logs", component: "AuditLogs" }
  // Add more items as needed
=======
    { label: "Dashboard", component: "Dashboard" },
    { label: "User Management", component: "ManageUsers" },
    { label: "Loan Applications", component: "LoanStatus" },
    { label: "Manage Loans", component: "ManageLoans" },
    { label: "Support Requests", component: "AdminSupportRequests" },
    { label: "Audit Logs", component: "AuditLogs" }
    // Add more items as needed
>>>>>>> 96fd11206ccd093a9073ef27cd21fe3287248ea3
  ];

  const [activeSection, setActiveSection] = useState("Dashboard");

  const sectionComponents = {
<<<<<<< HEAD
  "Dashboard": <Dashboard />,
  "ManageUsers": <ManageUsers />,
  "LoanStatus": <LoanStatus />,
  "ManageLoans": <ManageLoans />,
  // Add more mappings as needed
=======
    "Dashboard": <Dashboard counts={counts} />,
    "ManageUsers": <ManageUsers />,
    "LoanStatus": <LoanStatus />,
    "ManageLoans": <ManageLoans />,
    "AdminSupportRequests": <AdminSupportRequests />,
    "AuditLogs": <AuditLogs />
>>>>>>> 96fd11206ccd093a9073ef27cd21fe3287248ea3
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Top Navbar */}
      <nav className="flex items-center justify-between px-8 py-4 bg-white shadow-md">
        <span className="text-2xl font-extrabold text-blue-700 tracking-wide">LoanMS</span>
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
                onClick={() => { setDropdownOpen(false); navigate("/profile"); }}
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
                key={item.label}
                onClick={() => setActiveSection(item.component)}
                className={`flex items-center px-4 py-2 rounded-lg text-gray-700 hover:bg-blue-50 hover:text-blue-700 font-medium transition
                  ${activeSection === item.component ? "bg-blue-50 text-blue-700 font-bold" : ""}`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-4 md:p-8 overflow-y-auto">
          <div className="bg-white rounded-xl p-6 md:p-10 shadow min-h-[500px]">
            {loading ? (
              <div className="flex items-center justify-center h-20">
                <svg className="animate-spin h-6 w-6 text-blue-600 mr-2" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"></path>
                </svg>
                <span className="text-blue-700 font-semibold text-xs">Loading data...</span>
              </div>
            ) : (
              sectionComponents[activeSection]
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;
