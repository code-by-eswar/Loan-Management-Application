import React, { useEffect, useState } from "react";
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid } from "recharts";

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#A28BFE", "#FEA8B0"];

const Analytics = () => {
  const [totalLoans, setTotalLoans] = useState(0);
  const [reviewedLoans, setReviewedLoans] = useState(0);
  const [approvedLoans, setApprovedLoans] = useState(0);
  const [pendingLoans, setPendingLoans] = useState(0);
  const [ratioData, setRatioData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchAnalytics = async () => {
    setLoading(true);
    setError(null);
    try {
  // token already declared above
      const token = localStorage.getItem("token");
      const response = await fetch("http://localhost:8080/api/officer/loans", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const loans = await response.json();
      // Show global stats for all loans
      setTotalLoans(loans.length);
      setReviewedLoans(loans.filter(l => l.status === "REVIEWED" || l.status === "APPROVED" || l.status === "REJECTED").length);
      setApprovedLoans(loans.filter(l => l.status === "APPROVED").length);
      setPendingLoans(loans.filter(l => l.status === "PENDING" || l.status === "APPLIED").length);
      setRatioData([
        { name: "Total Loans", value: loans.length },
        { name: "Reviewed Loans", value: loans.filter(l => l.status === "REVIEWED" || l.status === "APPROVED" || l.status === "REJECTED").length },
        { name: "Approved Loans", value: loans.filter(l => l.status === "APPROVED").length },
        { name: "Pending Loans", value: loans.filter(l => l.status === "PENDING" || l.status === "APPLIED").length },
      ]);
    } catch (e) {
      setError("Failed to fetch analytics.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnalytics();
    // Listen for custom event to refetch analytics
    const handler = () => fetchAnalytics();
    window.addEventListener("officer-analytics-refresh", handler);
    return () => window.removeEventListener("officer-analytics-refresh", handler);
  }, []);

  return (
    <section className="bg-white rounded-xl p-6 mb-8 shadow animate-fade-in">
      <h2 className="text-xl md:text-2xl font-bold text-blue-800 mb-4">Officer Analytics</h2>
      {loading ? (
        <p>Loading analytics...</p>
      ) : error ? (
        <p style={{ color: "red" }}>{error}</p>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-blue-100 rounded-lg p-4 text-center">
              <div className="text-3xl font-bold text-blue-700">{totalLoans}</div>
              <div className="text-gray-700 mt-2">Total Loans</div>
            </div>
            <div className="bg-green-100 rounded-lg p-4 text-center">
              <div className="text-3xl font-bold text-green-700">{reviewedLoans}</div>
              <div className="text-gray-700 mt-2">Reviewed Loans</div>
            </div>
            <div className="bg-yellow-100 rounded-lg p-4 text-center">
              <div className="text-3xl font-bold text-yellow-700">{pendingLoans}</div>
              <div className="text-gray-700 mt-2">Pending Loans</div>
            </div>
            <div className="bg-purple-100 rounded-lg p-4 text-center">
              <div className="text-3xl font-bold text-purple-700">{approvedLoans}</div>
              <div className="text-gray-700 mt-2">Approved Loans</div>
            </div>
          </div>
          <div className="mb-8">
            <h3 className="text-lg font-bold text-blue-800 mb-2">Loan Review Ratio</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={ratioData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Legend payload={[
                  { value: 'Loans', type: 'square', color: '#2563eb' }
                ]} />
                <Bar dataKey="value" name="Loans" fill="#2563eb">
                  {ratioData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="mb-8">
            <h3 className="text-lg font-bold text-blue-800 mb-2">Reviewed vs Pending</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={[ 
                    { name: "Reviewed", value: reviewedLoans },
                    { name: "Pending", value: pendingLoans },
                  ]}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  label={({ name, value }) => `${name}: ${value}`}
                >
                  <Cell fill="#00C49F" />
                  <Cell fill="#FF8042" />
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </>
      )}
    </section>
  );
};

export default Analytics;
