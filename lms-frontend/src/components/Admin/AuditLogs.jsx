import axios from "axios";
import { useEffect, useState } from "react";
import { Cell, Legend, Pie, PieChart, Tooltip } from "recharts";
import { FiDownload } from "react-icons/fi";

const ACTION_COLORS = {
  ALL: "#838fa3ff",      // gray
  APPROVED: "#16a34a",   // green
  REJECTED: "#dc2626",   // red
  REVIEWED: "#ca8a04",   // yellow (amber-600)
  APPLIED: "#2563eb",    // blue (blue-600)
};

const allActions = ["ALL", "REVIEWED", "APPROVED", "REJECTED", "APPLIED"];

const AuditLogs = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [filterAction, setFilterAction] = useState("ALL");
  const [filterUserId, setFilterUserId] = useState("");
  const [filterLoanId, setFilterLoanId] = useState("");

  useEffect(() => {
    fetchLogs();
  }, []);

  const fetchLogs = async () => {
    setLoading(true);
    setError(null);
    try {
      const token = localStorage.getItem("token");
      if (!token) throw new Error("No token found, please login.");

      const response = await axios.get(
        "http://localhost:8080/api/admin/audit-logs",
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setLogs(response.data);
    } catch (err) {
      setError("Failed to fetch audit logs.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const filteredLogs = logs.filter((log) => {
    const matchAction =
      filterAction === "ALL" ? true : log.action === filterAction;
    const matchUserId = filterUserId
      ? log.userId?.toString() === filterUserId
      : true;
    const matchLoanId = filterLoanId
      ? log.loanId?.toString() === filterLoanId
      : true;
    return matchAction && matchUserId && matchLoanId;
  });

  // Pie chart should always show counts for all logs, not filtered logs
  const actionCounts = allActions
    .filter((a) => a !== "ALL")
    .map((action) => ({
      name: action,
      value: logs.filter((log) => log.action === action).length,
    }));

    const downloadCSV = () => {
    if (!filteredLogs.length) return;

    const headers = ["ID", "Action", "Notes", "Timestamp", "Loan ID", "User ID"];
    const rows = filteredLogs.map((log) => [
      `"${log.id}"`,
      `"${log.action}"`,
      `"${log.notes || ""}"`,
      `"${new Date(log.timestamp).toLocaleString()}"`,
      `"${log.loanId || ""}"`,
      `"${log.userId || ""}"`,
    ]);

    const csvContent =
      "data:text/csv;charset=utf-8," +
      [headers, ...rows].map((e) => e.join(",")).join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "audit_logs.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };


  return (
   <div className="p-6 max-w-4xl mx-auto font-sans">
  <h2 className="text-2xl font-bold mb-8 text-center">Audit Logs</h2>

  {/* Centered Pie Chart with single-line Legend */}
  <div className="flex justify-center mb-6">
    <PieChart width={500} height={300}>
      <Pie
        data={actionCounts}
        cx="50%"
        cy="50%"
        outerRadius={100}   // slightly bigger for better visual
        dataKey="value"
        label
      >
        {actionCounts.map((entry, index) => (
          <Cell key={`cell-${index}`} fill={ACTION_COLORS[entry.name]} />
        ))}
      </Pie>
      <Tooltip />
      <Legend
        layout="horizontal"   // horizontal layout
        verticalAlign="bottom" // place legend below pie chart
        align="center"         // center legend
        iconSize={12}
        wrapperStyle={{ marginTop: 10 }}
      />
    </PieChart>
  </div>
,
      {/* Filter Buttons */}
      <div className="mb-6 flex flex-wrap justify-center gap-3">
        {allActions.map((action) => (
          <button
            key={action}
            onClick={() => setFilterAction(action)}
            className={`px-4 py-2 rounded text-sm capitalize
              ${
                filterAction === action
                  ? `font-bold text-white`
                  : `font-normal text-gray-700 bg-gray-200 hover:bg-gray-300`
              }`}
            style={{
              backgroundColor:
                filterAction === action ? ACTION_COLORS[action] : undefined,
            }}
          >
            {action.toLowerCase()}
          </button>
        ))}
      </div>

     <div className="mb-8 flex flex-wrap justify-center items-center gap-6">
  <div className="flex items-center gap-2">
    <label htmlFor="filterUserId" className="font-semibold">
      Filter by User ID:
    </label>
    <input
      id="filterUserId"
      type="text"
      value={filterUserId}
      onChange={(e) => setFilterUserId(e.target.value)}
      placeholder="Enter user ID"
      className="border border-gray-300 rounded px-3 py-1 w-32 focus:outline-none focus:ring-2 focus:ring-blue-400"
    />
  </div>

  <div className="flex items-center gap-2">
    <label htmlFor="filterLoanId" className="font-semibold">
      Filter by Loan ID:
    </label>
    <input
      id="filterLoanId"
      type="text"
      value={filterLoanId}
      onChange={(e) => setFilterLoanId(e.target.value)}
      placeholder="Enter loan ID"
      className="border border-gray-300 rounded px-3 py-1 w-32 focus:outline-none focus:ring-2 focus:ring-blue-400"
    />
  </div>

  <button
    onClick={downloadCSV}
    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition flex items-center gap-2 font-semibold"
  >
    <FiDownload size={18} /> Download CSV
  </button>
</div>
      {/* Loading & Error */}
      {loading && (
        <p className="text-center text-gray-600">Loading audit logs...</p>
      )}
      {error && (
        <p className="text-center text-red-600 font-semibold">{error}</p>
      )}

      {/* Table */}
      {!loading && !error && (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse border border-gray-300 shadow-lg mx-auto">
            <thead className="bg-blue-100 text-blue-800">
              <tr>
                <th className="border border-gray-300 p-2">ID</th>
                <th className="border border-gray-300 p-2">Action</th>
                <th className="border border-gray-300 p-2">Notes</th>
                <th className="border border-gray-300 p-2">Timestamp</th>
                <th className="border border-gray-300 p-2">Loan ID</th>
                <th className="border border-gray-300 p-2">User ID</th>
              </tr>
            </thead>
            <tbody>
              {filteredLogs.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="text-center italic p-4 text-gray-500"
                  >
                    No logs found.
                  </td>
                </tr>
              ) : (
                filteredLogs.map((log) => (
                  <tr
                    key={log.id}
                    className="border-b border-gray-200 hover:bg-gray-50 transition-colors"
                  >
                    <td className="border border-gray-300 p-2">{log.id}</td>
                    <td
                      className="border border-gray-300 p-2 font-semibold capitalize"
                      style={{ color: ACTION_COLORS[log.action] || "black" }}
                    >
                      {log.action}
                    </td>
                    <td className="border border-gray-300 p-2">
                      {log.notes || "-"}
                    </td>
                    <td className="border border-gray-300 p-2">
                      {new Date(log.timestamp).toLocaleString()}
                    </td>
                    <td className="border border-gray-300 p-2">
                      {log.loanId || "-"}
                    </td>
                    <td className="border border-gray-300 p-2">
                      {log.userId || "-"}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AuditLogs;
