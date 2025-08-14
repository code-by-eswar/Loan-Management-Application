import React, { useEffect, useState } from "react";
import axios from "axios";
import { FiSearch } from "react-icons/fi";

const TotalLoanApplications = () => {
  const [loans, setLoans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("");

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

  // Filter loans by applicant name and status
  const filteredLoans = loans.filter((loan) => {
    const name = loan.applicantName || loan.user?.name || "";
    const statusMatch = filterStatus ? loan.status === filterStatus : true;
    return name.toLowerCase().includes(search.toLowerCase()) && statusMatch;
  });

  // CSV download handler
  const handleDownloadCSV = () => {
    if (filteredLoans.length === 0) return;
    const headers = ["ID", "Applicant", "Amount", "Term (months)", "Purpose", "Status"];
    const rows = filteredLoans.map(loan => [
      loan.id,
      loan.applicantName || loan.user?.name || "N/A",
      loan.amount,
      loan.termMonths,
      loan.purpose || "N/A",
      loan.status
    ]);
    const csvContent = [headers, ...rows].map(e => e.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "loan_applications.csv";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <section>
      <h3 className="text-xl font-semibold mb-4">Total Loan Applications</h3>
      <div className="flex flex-col md:flex-row items-center gap-2 mb-3">
        <div className="flex items-center bg-white rounded shadow px-2 py-1 w-full md:w-1/4">
          <FiSearch className="text-blue-500 mr-2" />
          <input
            type="text"
            placeholder="Search by applicant name..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="outline-none w-full bg-transparent text-xs"
          />
        </div>
        <div className="flex items-center gap-2 w-full md:w-1/3">
          <select
            value={filterStatus}
            onChange={e => setFilterStatus(e.target.value)}
            className="px-2 py-1 rounded border bg-white text-gray-700 text-xs w-full"
          >
            <option value="">All Statuses</option>
            <option value="APPROVED">Approved</option>
            <option value="REJECTED">Rejected</option>
            <option value="PENDING">Pending</option>
            <option value="REVIEWED">Reviewed</option>
          </select>
          <button
            onClick={handleDownloadCSV}
            className="px-2 py-1 rounded border bg-blue-600 text-white text-xs font-semibold shadow hover:bg-blue-700 w-full"
            style={{ height: '32px' }}
            disabled={filteredLoans.length === 0}
          >
            Download CSV
          </button>
        </div>
      </div>
      {loading ? (
        <div className="text-gray-500">Loading...</div>
      ) : filteredLoans.length === 0 ? (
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
                <th className="px-4 py-2 text-center font-bold text-blue-700">Purpose</th>
                <th className="px-4 py-2 text-center font-bold text-blue-700">Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredLoans.map((loan) => (
                <tr key={loan.id} className="hover:bg-blue-50 even:bg-gray-50">
                  <td className="px-4 py-2 text-center">{loan.id}</td>
                  <td className="px-4 py-2 text-center">{loan.applicantName || loan.user?.name || "N/A"}</td>
                  <td className="px-4 py-2 text-center">{loan.amount}</td>
                  <td className="px-4 py-2 text-center">{loan.termMonths}</td>
                  <td className="px-4 py-2 text-center">{loan.purpose || "N/A"}</td>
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