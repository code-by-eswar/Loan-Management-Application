import axios from "axios";
import { useEffect, useState } from "react";
import { Cell, Legend, Pie, PieChart, Tooltip } from "recharts";

const COLORS = ["#dc2626", "#16a34a"]; // red, green

export default function AdminSupportRequests() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [showConfirm, setShowConfirm] = useState(false);
  const [resolutionText, setResolutionText] = useState("");
  const [resolutionError, setResolutionError] = useState("");
  const [modalAnim, setModalAnim] = useState(false);
  const [filter, setFilter] = useState("all"); // 'all', 'pending', 'resolved'
  const [toast, setToast] = useState("");

  const token = localStorage.getItem("token");
  const role = "admin";

  useEffect(() => {
    fetchSupportRequests();
  }, []);

  const fetchSupportRequests = async () => {
    try {
      const res = await axios.get(
        `http://localhost:8080/api/admin/support/all?role=${role}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setRequests(res.data);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching support requests", err);
      setLoading(false);
    }
  };

  const handleResolveClick = (request) => {
    setSelectedRequest(request);
    setResolutionText("");
    setShowConfirm(true);
    setTimeout(() => setModalAnim(true), 50); // trigger animation
  };

  const confirmResolve = async () => {
    if (!resolutionText.trim()) {
      setResolutionError("Resolution is required.");
  setTimeout(() => setResolutionError("") , 2000);
      return;
    }
    setResolutionError("");
    try {
      await axios.put(
        `http://localhost:8080/api/admin/support/${selectedRequest.id}/status?status=1`,
        { resolution: resolutionText }, // send resolution text
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setModalAnim(false);
      setTimeout(() => setShowConfirm(false), 300); // allow animation out
      setSelectedRequest(null);
      setToast("✅ Resolved successfully!");
      fetchSupportRequests();
      setTimeout(() => setToast(""), 3000);
    } catch (err) {
      console.error("Error updating request", err);
      setToast("Failed to update request.");
      setTimeout(() => setToast(""), 3000);
    }
  };

  const filteredRequests = requests.filter((req) => {
    if (filter === "pending") return req.status === 0;
    if (filter === "resolved") return req.status === 1;
    return true;
  });

  const pendingCount = requests.filter((r) => r.status === 0).length;
  const resolvedCount = requests.filter((r) => r.status === 1).length;

  if (loading) {
    return <div className="p-6 text-center">Loading support requests...</div>;
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Support Requests</h1>

      {/* Toast message */}
      {toast && (
        <div className="mb-4 p-3 bg-green-100 text-green-800 rounded shadow animate-bounce">
          {toast}
        </div>
      )}

      {/* Filters */}
      <div className="mb-4 flex gap-4">
        {["all", "pending", "resolved"].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded ${
              filter === f
                ? "bg-blue-600 text-white"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      {/* Pie chart with Recharts */}
      <div className="max-w-xs mb-6">
        <PieChart width={300} height={250}>
          <Pie
            data={[
              { name: "Pending", value: pendingCount },
              { name: "Resolved", value: resolvedCount },
            ]}
            cx="50%"
            cy="50%"
            outerRadius={80}
            dataKey="value"
            label
          >
            {[
              { name: "Pending", value: pendingCount },
              { name: "Resolved", value: resolvedCount },
            ].map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </div>

      {filteredRequests.length === 0 ? (
        <p>No support requests found.</p>
      ) : (
        <table className="w-full border-collapse border border-gray-300 shadow-lg">
          <thead>
            <tr className="bg-blue-100 text-blue-800">
              <th className="border p-2">ID</th>
              <th className="border p-2">Name</th>
              <th className="border p-2">Mobile</th>
              <th className="border p-2">Email</th>
              <th className="border p-2">Query</th>
              <th className="border p-2">Status</th>
              <th className="border p-2">Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredRequests.map((req) => (
              <tr key={req.id}>
                <td className="border p-2">{req.id}</td>
                <td className="border p-2">{req.name}</td>
                <td className="border p-2">{req.mobile}</td>
                <td className="border p-2">{req.email}</td>
                <td className="border p-2">{req.query}</td>
                <td className="border p-2">
                  <span
                    className={`px-2 py-1 rounded font-semibold ${
                      req.status === 1
                        ? "bg-green-100 text-green-800"
                        : "bg-red-100 text-red-800"
                    }`}
                  >
                    {req.status === 1 ? "Resolved" : "Pending"}
                  </span>
                </td>
                <td className="border p-2">
                  {req.status === 0 && (
                    <button
                      onClick={() => handleResolveClick(req)}
                      className="px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600"
                    >
                      Resolve
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* Custom Confirmation Popup */}
      {showConfirm && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-30 z-50">
          <div className={`bg-white border-2 border-blue-200 rounded-xl shadow-xl p-8 w-96 transform transition-all duration-300 ${modalAnim ? 'scale-100 opacity-100' : 'scale-90 opacity-0'}`}>
            <h2 className="text-xl font-bold mb-2 text-blue-700">Resolve Support Request</h2>
            <p className="mb-2 text-blue-600 font-medium">Enter your resolution below:</p>
            <textarea
              className="w-full border border-blue-300 rounded p-3 mb-2 focus:outline-none focus:ring-2 focus:ring-blue-400 transition bg-blue-50 text-blue-900 placeholder-blue-400 font-medium"
              rows={3}
              value={resolutionText}
              onChange={e => setResolutionText(e.target.value)}
              placeholder="Type your resolution..."
              autoFocus
              required
            />
            {resolutionError && (
              <div className="text-red-500 font-semibold mb-2 animate-pulse">{resolutionError}</div>
            )}
            <div className="flex justify-end gap-4 mt-2">
              <button
                onClick={() => { setModalAnim(false); setTimeout(() => setShowConfirm(false), 300); }}
                className="px-4 py-2 bg-gray-200 text-blue-700 rounded font-bold shadow hover:bg-gray-300 transition"
              >
                Cancel
              </button>
              <button
                onClick={confirmResolve}
                className="px-4 py-2 bg-blue-600 text-white rounded font-bold shadow hover:bg-blue-700 transition"
              >
                Resolve
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
