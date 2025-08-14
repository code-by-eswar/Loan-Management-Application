import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  PieChart,
  Pie,
  Cell,
  Legend,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";


const STATUS_COLORS = {
  PENDING: "#fbbf24", // yellow
  REVIEWED: "#3b82f6", // blue
  APPROVED: "#22c55e", // green
  REJECTED: "#ef4444", // red
};

const STATUSES = ["ALL", "PENDING", "REVIEWED", "APPROVED", "REJECTED"];


// Explicit Tailwind classes for buttons to avoid purge issues

const STATUS_BUTTON_CLASSES = {
  ALL: "bg-gray-500 text-white",
  PENDING: "bg-yellow-500 text-white",
  REVIEWED: "bg-blue-500 text-white",
  APPROVED: "bg-green-500 text-white",
  REJECTED: "bg-red-500 text-white",
};

const LoanStatus = () => {
  const [loans, setLoans] = useState([]);
  const [filterStatus, setFilterStatus] = useState("ALL");

  const fetchLoans = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get("http://localhost:8080/api/user/loans", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setLoans(response.data);
    } catch (error) {
      console.error("Error fetching loans:", error);
    }
  };

  useEffect(() => {
    fetchLoans();
  }, []);


  // Filter loans according to filterStatus

  const handleDownload = async (loan) => {
    if (loan.status !== "APPROVED") {
      toast.error(
        "Unable to download because your loan is not yet sanctioned.",
        { position: "top-center", autoClose: 4000 }
      );
      return;
    }

    try {
      const token = localStorage.getItem("token");
      const response = await axios.get(
        `http://localhost:8080/api/user/documents/sanction-letter/${loan.loanId}`,
        {
          headers: { Authorization: `Bearer ${token}` },
          responseType: "blob",
        }
      );

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `sanction_letter_${loan.loanId}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error) {
      console.error(
        "Error downloading sanction letter:",
        error.response || error
      );
      toast.error(
        "Failed to download sanction letter. Please try again later.",
        {
          position: "top-center",
          autoClose: 4000,
        }
      );
    }
  };

  // Filter loans

  const filteredLoans =
    filterStatus === "ALL"
      ? loans
      : loans.filter((loan) => loan.status === filterStatus);

  // Count loans by status for pie chart
  const statusCounts = ["PENDING", "REVIEWED", "APPROVED", "REJECTED"].map(
    (status) => ({
      name: status,
      value: loans.filter((loan) => loan.status === status).length,
    })
  );

  return (
    <div className="p-6 max-w-7xl mx-auto">

      <ToastContainer />

      <h2 className="text-2xl font-semibold text-blue-800 mb-6">
        Your Loan Applications
      </h2>

      {/* Buttons for status filter */}
      <div className="mb-6 flex gap-4 flex-wrap">
        {STATUSES.map((status) => (
          <button
            key={status}
            onClick={() => setFilterStatus(status)}
            className={`px-4 py-2 rounded font-medium ${
              filterStatus === status
                ? STATUS_BUTTON_CLASSES[status]
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            {status.charAt(0) + status.slice(1).toLowerCase()}
          </button>
        ))}
      </div>

      {/* Pie Chart */}
      <div style={{ width: "100%", height: 300, marginBottom: 40 }}>
        <ResponsiveContainer>
          <PieChart>
            <Pie
              data={statusCounts}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={100}
              label={({ name, percent }) =>
                percent > 0 ? `${name}: ${(percent * 100).toFixed(0)}%` : null
              }
            >
              {statusCounts.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={STATUS_COLORS[entry.name] || "#8884d8"}
                />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Loan Table */}
      {filteredLoans.length === 0 ? (
        <p className="text-gray-600">No loans found for selected status.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white shadow-md rounded-lg overflow-hidden">
            <thead >
              <tr className="bg-blue-100 text-blue-800">
                <th className="px-6 py-3 text-left">Loan ID</th>
                <th className="px-6 py-3 text-left">Product</th>
                <th className="px-6 py-3 text-left">Amount</th>
                <th className="px-6 py-3 text-left">Term (Months)</th>
                <th className="px-6 py-3 text-left">Interest Rate</th>
                <th className="px-6 py-3 text-left">Status</th>
                <th className="px-6 py-3 text-left">Purpose</th>
                <th className="px-6 py-3 text-left">Created</th>
                <th className="px-6 py-3 text-left">Sanction Letter</th>
              </tr>
            </thead>
            <tbody>
              {filteredLoans.map((loan) => (
                <tr key={loan.loanId} className="border-t hover:bg-gray-50">
                  <td className="px-6 py-3">{loan.loanId}</td>
                  <td className="px-6 py-3">{loan.productName || "N/A"}</td>
                  <td className="px-6 py-3">₹{loan.amount}</td>
                  <td className="px-6 py-3">{loan.termMonths}</td>
                  <td className="px-6 py-3">{loan.interestRate}%</td>
                  <td className="px-6 py-3">
                    <span
                      className={`px-2 py-1 rounded-full text-sm font-medium ${
                        loan.status === "APPROVED"
                          ? "bg-green-100 text-green-700"
                          : loan.status === "REJECTED"
                          ? "bg-red-100 text-red-700"
                          : loan.status === "REVIEWED"
                          ? "bg-blue-100 text-blue-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {loan.status}
                    </span>
                  </td>
                  <td className="px-6 py-3">{loan.purpose || "N/A"}</td>
                  <td className="px-6 py-3">
                    {new Date(loan.createdAt).toLocaleDateString()}
                  </td>

                  <td className="px-6 py-3">
                    <button
                      onClick={() => handleDownload(loan)}
                      className="px-4 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
                    >
                      Download
                    </button>
                  </td>

                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default LoanStatus;
