import React, { useEffect, useState } from "react";
import axios from "axios";

const LoanStatus = () => {
  const [loans, setLoans] = useState([]);

  useEffect(() => {
    const fetchLoans = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await axios.get(
          "http://localhost:8080/api/user/loans",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        setLoans(response.data);
      } catch (error) {
        console.error("Error fetching loans:", error);
      }
    };

    fetchLoans();
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold text-blue-800 mb-6">
        Your Loan Applications
      </h2>
      {loans.length === 0 ? (
        <p className="text-gray-600">You haven't applied for any loans yet.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white shadow-md rounded-lg overflow-hidden">
            <thead className="bg-blue-100 text-blue-800">
              <tr>
                <th className="px-6 py-3 text-left">Loan ID</th>
                <th className="px-6 py-3 text-left">Product</th>
                <th className="px-6 py-3 text-left">Amount</th>
                <th className="px-6 py-3 text-left">Term (Months)</th>
                <th className="px-6 py-3 text-left">Interest Rate</th>
                <th className="px-6 py-3 text-left">Status</th>
                <th className="px-6 py-3 text-left">Purpose</th>
                <th className="px-6 py-3 text-left">Created</th>
              </tr>
            </thead>
            <tbody>
              {loans.map((loan) => (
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
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {loan.status}
                    </span>
                  </td>
                  <td className="px-6 py-3">{loan.purpose || "N/A"}</td>
                  <td className="px-6 py-3">{loan.createdAt}</td>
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
