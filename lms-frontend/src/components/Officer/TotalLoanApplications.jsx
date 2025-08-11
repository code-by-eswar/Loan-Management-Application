import React, { useEffect, useState } from "react";
import axios from "axios";

const TotalLoanApplications = () => {
  const [loans, setLoans] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    axios
      .get("http://localhost:8080/api/officer/loans", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setLoans(res.data))
      .catch(() => setLoans([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section>
      <h3 className="text-xl font-semibold mb-4">Total Loan Applications</h3>
      {loading ? (
        <div className="text-gray-500">Loading...</div>
      ) : loans.length === 0 ? (
        <div className="text-gray-500">No loan applications found.</div>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white rounded shadow">
            <thead className="bg-blue-100">
              <tr>
                <th className="px-4 py-2 text-center font-bold text-blue-700">ID</th>
                <th className="px-4 py-2 text-center font-bold text-blue-700">Applicant</th>
                <th className="px-4 py-2 text-center font-bold text-blue-700">Amount</th>
                <th className="px-4 py-2 text-center font-bold text-blue-700">Term (months)</th>
                <th className="px-4 py-2 text-center font-bold text-blue-700">Status</th>
              </tr>
            </thead>
            <tbody>
              {loans.map((loan) => (
                <tr key={loan.id} className="hover:bg-blue-50 even:bg-gray-50">
                  <td className="px-4 py-2 text-center">{loan.id}</td>
                  <td className="px-4 py-2 text-center">{loan.applicantName || loan.user?.name || "N/A"}</td>
                  <td className="px-4 py-2 text-center">{loan.amount}</td>
                  <td className="px-4 py-2 text-center">{loan.termMonths}</td>
                  <td className="px-4 py-2 text-center">
                    {loan.status === "APPROVED" ? (
                      <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-semibold">APPROVED</span>
                    ) : loan.status === "REJECTED" ? (
                      <span className="bg-red-100 text-red-700 px-2 py-1 rounded-full text-xs font-semibold">REJECTED</span>
                    ) : loan.status === "PENDING" ? (
                      <span className="bg-yellow-100 text-yellow-700 px-2 py-1 rounded-full text-xs font-semibold">PENDING</span>
                    ) : loan.status === "REVIEWED" ? (
                      <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded-full text-xs font-semibold">REVIEWED</span>
                    ) : (
                      <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded-full text-xs font-semibold">{loan.status}</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
};

export default TotalLoanApplications;