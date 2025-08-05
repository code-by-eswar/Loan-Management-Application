import React, { useEffect, useState } from "react";
import axios from "axios";

export default function LoanStatus() {
  const [loans, setLoans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState({ show: false, msg: "", ok: true });

  const token = localStorage.getItem("token");

  const axiosConfig = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  const BASE_URL = "http://localhost:8080/api/admin"; // 👈 Backend base URL

  useEffect(() => {
    fetchLoans();
  }, []);

  const fetchLoans = async () => {
    try {
      const res = await axios.get(`${BASE_URL}/loans`, axiosConfig);
      setLoans(res.data);
    } catch (err) {
      console.error("Error fetching loans:", err);
      setToast({ show: true, msg: "Failed to load loans.", ok: false });
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (id) => {
    try {
      const res = await axios.put(`${BASE_URL}/approve/${id}`, {}, axiosConfig);
      setToast({ show: true, msg: res.data, ok: true });
      fetchLoans();
    } catch (err) {
      setToast({
        show: true,
        msg: err.response?.data || "Approve failed",
        ok: false,
      });
    }
  };

  const handleReject = async (id) => {
    try {
      const res = await axios.put(`${BASE_URL}/reject/${id}`, {}, axiosConfig);
      setToast({ show: true, msg: res.data, ok: true });
      fetchLoans();
    } catch (err) {
      setToast({
        show: true,
        msg: err.response?.data || "Reject failed",
        ok: false,
      });
    }
  };

  return (
    <div className="p-4 md:p-8 min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 transition-colors duration-700">
      <h2 className="text-2xl font-extrabold text-blue-800 mb-6 tracking-tight animate-fade-in-down">
        Loan Applications
      </h2>

      {toast.show && (
        <div
          className={`fixed top-6 right-6 z-50 px-6 py-3 rounded-lg shadow-lg transition-all duration-500 animate-slide-in
          ${toast.ok ? "bg-green-500 text-white" : "bg-red-500 text-white"}`}
        >
          {toast.msg}
        </div>
      )}

      <div className="bg-white rounded-xl shadow-xl p-6 transition-all duration-500 animate-fade-in-up">
        {loading ? (
          <div className="flex items-center justify-center h-32">
            <svg className="animate-spin h-8 w-8 text-blue-600 mr-3" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"></path>
            </svg>
            <span className="text-blue-700 font-semibold">Loading loans...</span>
          </div>
        ) : loans.length === 0 ? (
          <p className="text-gray-500 text-center py-8 animate-fade-in">No loan applications found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full border-separate border-spacing-y-2">
              <thead>
                <tr className="bg-blue-100 text-blue-800 animate-fade-in-down">
                  <th className="p-3 rounded-l-lg">ID</th>
                  <th className="p-3">User</th>
                  <th className="p-3">Amount</th>
                  <th className="p-3">Status</th>
                  <th className="p-3 rounded-r-lg">Action</th>
                </tr>
              </thead>
              <tbody>
                {loans.map((loan, idx) => (
                  <tr
                    key={loan.id}
                    className={`text-center bg-white shadow transition-transform duration-300 hover:scale-[1.02] hover:bg-blue-50 animate-fade-in-up`}
                    style={{ animationDelay: `${idx * 60}ms` }}
                  >
                    <td className="p-3 font-semibold text-blue-700">{loan.id}</td>
                    <td className="p-3">{loan.user?.name || "N/A"}</td>
                    <td className="p-3">₹{loan.amount}</td>
                    <td className="p-3">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold
                      ${loan.status === "APPROVED" ? "bg-green-100 text-green-700" :
                        loan.status === "REJECTED" ? "bg-red-100 text-red-700" :
                        "bg-yellow-100 text-yellow-700 animate-pulse"}`}>
                        {loan.status}
                      </span>
                    </td>
                    <td className="p-3 space-x-2">
                      <button
                        onClick={() => handleApprove(loan.id)}
                        disabled={loan.status !== "PENDING"}
                        className="bg-green-500 text-white px-4 py-1.5 rounded shadow hover:bg-green-600 focus:ring-2 focus:ring-green-300 transition disabled:opacity-50"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => handleReject(loan.id)}
                        disabled={loan.status !== "PENDING"}
                        className="bg-red-500 text-white px-4 py-1.5 rounded shadow hover:bg-red-600 focus:ring-2 focus:ring-red-300 transition disabled:opacity-50"
                      >
                        Reject
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
      {/* Animations */}
      <style>
        {`
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(20px);}
          to { opacity: 1; transform: translateY(0);}
        }
        @keyframes fade-in-down {
          from { opacity: 0; transform: translateY(-20px);}
          to { opacity: 1; transform: translateY(0);}
        }
        @keyframes slide-in {
          from { opacity: 0; transform: translateX(40px);}
          to { opacity: 1; transform: translateX(0);}
        }
        .animate-fade-in-up { animation: fade-in-up 0.6s both;}
        .animate-fade-in-down { animation: fade-in-down 0.6s both;}
        .animate-slide-in { animation: slide-in 0.5s both;}
      `}
      </style>
    </div>
  );
}
