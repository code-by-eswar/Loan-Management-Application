import React, { useEffect, useState } from "react";
import axios from "axios";
import { FiDownload, FiSearch } from "react-icons/fi";
import {
  PieChart, Pie, Cell, Tooltip, Legend,
  BarChart, Bar, XAxis, YAxis, CartesianGrid
} from "recharts";

export default function LoanStatus() {
  const [loans, setLoans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState({ show: false, msg: "", ok: true });
  const [filterUserId, setFilterUserId] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [filteredLoans, setFilteredLoans] = useState([]);
  const [downloading, setDownloading] = useState(false); // ✅ new state

  const token = localStorage.getItem("token");
  const axiosConfig = { headers: { Authorization: `Bearer ${token}` } };
  const BASE_URL = "http://localhost:8080/api/admin";

  useEffect(() => { fetchLoans(); }, []);

  useEffect(() => {
    setFilteredLoans(
      loans.filter((loan) => {
        const matchesUserId = filterUserId
          ? String(loan.user?.id || "").includes(filterUserId)
          : true;
        const matchesStatus = filterStatus
          ? loan.status === filterStatus
          : true;
        return matchesUserId && matchesStatus;
      })
    );
  }, [loans, filterUserId, filterStatus]);

  const fetchLoans = async () => {
    try {
      const res = await axios.get(`${BASE_URL}/loans`, axiosConfig);
      setLoans(res.data);
    } catch (err) {
      console.error("Error fetching loans:", err);
      showToast("Failed to load loans.", false);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (id, status) => {
    if (status === "PENDING") return showToast("Loan hasn't been reviewed yet.", false);
    try {
      const res = await axios.put(`${BASE_URL}/approve/${id}`, {}, axiosConfig);
      showToast(res.data, true);
      fetchLoans();
    } catch (err) {
      showToast(err.response?.data || "Approve failed", false);
    }
  };

  const handleReject = async (id, status) => {
    if (status === "PENDING") return showToast("Loan hasn't been reviewed yet.", false);
    try {
      const res = await axios.put(`${BASE_URL}/reject/${id}`, {}, axiosConfig);
      showToast(res.data, false);
      fetchLoans();
    } catch (err) {
      showToast(err.response?.data || "Reject failed", false);
    }
  };

  const showToast = (msg, ok) => {
    setToast({ show: true, msg, ok });
    setTimeout(() => setToast({ show: false, msg: "", ok }), 3000);
  };

  // Dashboard summary
  const total = loans.length;
  const approved = loans.filter(l => l.status === "APPROVED").length;
  const rejected = loans.filter(l => l.status === "REJECTED").length;
  const pending = loans.filter(l => l.status === "PENDING").length;
  const reviewed = loans.filter(l => l.status === "REVIEWED").length;

  // Pie chart data
  const pieData = [
    { name: "Approved", value: approved },
    { name: "Pending", value: pending },
    { name: "Reviewed", value: reviewed },
    { name: "Rejected", value: rejected },
  ];
  const COLORS = ["#22c55e", "#facc15", "#3b82f6", "#ef4444"];

  // Monthly chart data (all months included)
  const monthlyData = Array.from({ length: 12 }, (_, i) => ({
    month: new Date(0, i).toLocaleString('default', { month: 'short' }),
    total: 0
  }));
  loans.forEach(loan => {
    const month = new Date(loan.createdAt || loan.date || new Date()).getMonth();
    monthlyData[month].total += 1;
  });

  // ✅ Updated Download CSV with spinner + delay
  const handleDownload = () => {
    setDownloading(true);

    setTimeout(() => {
      const headers = ["ID", "User", "Product", "Amount", "Purpose", "Officer", "Officer Remark", "Status"];
      const rows = filteredLoans.map(l =>
        [
          l.id,
          l.user?.name || "N/A",
          l.product?.name || "N/A",
          l.amount,
          l.purpose || l.reason || "N/A",
          l.reviewedBy?.name || "—",
          l.officerRemark || "—",
          l.status
        ].join(",")
      );
      const csv = [headers.join(","), ...rows].join("\n");
      const blob = new Blob([csv], { type: "text/csv" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "loan_statuses.csv";
      a.click();
      URL.revokeObjectURL(url);

      setDownloading(false);
      showToast("CSV downloaded successfully ✅", true);
    }, 2500); // ⏳ 2.5s delay
  };

  const maxTotal = Math.max(...monthlyData.map(d => d.total));
  const niceMax = Math.ceil(maxTotal / 5) * 5;

  return (
    <>
      <h2 className="text-xl font-bold text-blue-800 mb-3 tracking-tight text-center">Loan Applications</h2>

      {/* Dashboard Section */}
      <div className="bg-white p-4 rounded shadow mb-4 flex flex-wrap justify-center gap-20">
        {/* Pie Chart */}
        <div className="flex flex-col items-center min-w-[350px]">
          <h3 className="font-bold text-sm mb-2">Loan Status Distribution</h3>
          <PieChart width={350} height={250}>
            <Pie data={pieData} cx="50%" cy="50%" outerRadius={80} dataKey="value" label>
              {pieData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend layout="horizontal" verticalAlign="bottom" align="center" iconType="circle"
              wrapperStyle={{ fontSize: '12px', marginTop: '10px', marginLeft: '1px' }} />
          </PieChart>
        </div>

        {/* Bar Chart */}
        <div className="flex flex-col items-center min-w-[350px]">
          <h3 className="font-bold text-sm mb-2">Monthly Loan Applications</h3>
          <BarChart width={350} height={250} data={monthlyData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis type="number" domain={[0, niceMax]} tickCount={niceMax / 5 + 1} />
            <Tooltip />
            <Legend wrapperStyle={{ fontSize: '12px' }} />
            <Bar dataKey="total" fill="#3b82f6" barSize={25} />
          </BarChart>
        </div>
      </div>

      {/* Summary Badges */}
      <div className="flex flex-wrap gap-2 mb-4 text-xs justify-center">
        <span className="bg-white border rounded px-2 py-1 text-blue-700">Total: {total}</span>
        <span className="bg-green-100 border border-green-200 rounded px-2 py-1 text-green-700">Approved: {approved}</span>
        <span className="bg-yellow-100 border border-yellow-200 rounded px-2 py-1 text-yellow-700">Pending: {pending}</span>
        <span className="bg-blue-100 border border-blue-200 rounded px-2 py-1 text-blue-700">Reviewed: {reviewed}</span>
        <span className="bg-red-100 border border-red-200 rounded px-2 py-1 text-red-700">Rejected: {rejected}</span>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row items-center gap-2 mb-3 justify-center">
        <div className="flex items-center bg-white rounded shadow px-2 py-1 w-full md:w-1/4">
          <FiSearch className="text-blue-500 mr-2" />
          <input
            type="text"
            placeholder="Filter by User ID"
            value={filterUserId}
            onChange={e => setFilterUserId(e.target.value)}
            className="outline-none w-full bg-transparent text-xs"
          />
        </div>
        <select
          value={filterStatus}
          onChange={e => setFilterStatus(e.target.value)}
          className="px-2 py-1 rounded border bg-white text-gray-700 text-xs"
        >
          <option value="">All Statuses</option>
          <option value="APPROVED">Approved</option>
          <option value="REJECTED">Rejected</option>
          <option value="PENDING">Pending</option>
          <option value="REVIEWED">Reviewed</option>
        </select>

        {/* ✅ Download CSV Button */}
        <button
          onClick={handleDownload}
          disabled={downloading}
          className="flex items-center gap-1 bg-blue-600 text-white px-2 py-1 rounded shadow hover:bg-blue-700 text-xs disabled:opacity-60"
        >
          {downloading ? (
            <>
              <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"></path>
              </svg>
              Preparing CSV...
            </>
          ) : (
            <>
              <FiDownload /> Download CSV
            </>
          )}
        </button>
      </div>

      {/* Toast Notification */}
      {toast.show && (
        <div
          className={`fixed top-6 right-6 z-50 px-4 py-2 rounded shadow transition-all duration-500 animate-slide-in
          ${toast.ok ? "bg-green-500 text-white" : "bg-red-500 text-white"}`}
        >
          {toast.msg}
        </div>
      )}

      {/* Loan Table */}
      <div className="bg-white rounded shadow p-2 overflow-x-auto">
        {loading ? (
          <div className="flex items-center justify-center h-20">
            <svg className="animate-spin h-6 w-6 text-blue-600 mr-2" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"></path>
            </svg>
            <span className="text-blue-700 font-semibold text-xs">Loading loans...</span>
          </div>
        ) : filteredLoans.length === 0 ? (
          <p className="text-gray-500 text-center py-4 text-xs">No loan applications found.</p>
        ) : (
          <table className="min-w-full text-xs">
            <thead>
              <tr className="bg-blue-100 text-blue-800">
                <th className="p-2 rounded-l">ID</th>
                <th className="p-2">Applicant</th>
                <th className="p-2">Product</th>
                <th className="p-2">Amount</th>
                <th className="p-2">Purpose</th>
                <th className="p-2">Officer</th>
                <th className="p-2">Officer Remark</th>
                <th className="p-2">Status</th>
                <th className="p-2 rounded-r">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredLoans.map((loan) => (
                <tr key={loan.id} className="text-center bg-white hover:bg-blue-50">
                  <td className="p-2 font-semibold text-blue-700">{loan.id}</td>
                  <td className="p-2">{loan.applicantName || loan.user?.name || "N/A"}</td>
                  <td className="p-2">{loan.product?.name || "N/A"}</td>
                  <td className="p-2">₹{loan.amount}</td>
                  <td className="p-2">{loan.purpose || loan.reason || "N/A"}</td>
                  <td className="p-2">{loan.reviewedBy?.name || "—"}</td>
                  <td className="p-2 break-words max-w-[150px]">{loan.officerRemark || "—"}</td>
                  <td className="p-2">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-bold
                      ${loan.status === "APPROVED" ? "bg-green-100 text-green-700" :
                        loan.status === "REJECTED" ? "bg-red-100 text-red-700" :
                        loan.status === "REVIEWED" ? "bg-blue-100 text-blue-700" :
                        "bg-yellow-100 text-yellow-700 animate-pulse"}`}>
                      {loan.status}
                    </span>
                  </td>
                  <td className="p-2 space-x-1">
                    <button
                      onClick={() => handleApprove(loan.id, loan.status)}
                      disabled={loan.status !== "REVIEWED" && loan.status !== "PENDING"}
                      className="bg-green-500 text-white px-2 py-1 rounded shadow hover:bg-green-600 transition disabled:opacity-50 text-xs"
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => handleReject(loan.id, loan.status)}
                      disabled={loan.status !== "REVIEWED" && loan.status !== "PENDING"}
                      className="bg-red-500 text-white px-2 py-1 rounded shadow hover:bg-red-600 transition disabled:opacity-50 text-xs"
                    >
                      Reject
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <style>
        {`
        @keyframes slide-in {
          from { opacity: 0; transform: translateX(40px);}
          to { opacity: 1; transform: translateX(0);}
        }
        .animate-slide-in { animation: slide-in 0.5s both;}
      `}
      </style>
    </>
  );
}
