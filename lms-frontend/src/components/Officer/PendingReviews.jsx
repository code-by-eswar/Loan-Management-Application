import React, { useEffect, useState } from "react";
import axios from "axios";

const PendingReviews = () => {
  const [loans, setLoans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [selectedLoan, setSelectedLoan] = useState(null);
  const [remark, setRemark] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [toast, setToast] = useState({ show: false, text: "", type: "success" });

  useEffect(() => {
    const token = localStorage.getItem("token");
    axios
      .get("http://localhost:8080/api/officer/loans", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        // Only show loans with status PENDING
        const pendingLoans = res.data.filter((loan) => loan.status === "PENDING");
        setLoans(pendingLoans);
      })
      .catch(() => {
        setLoans([]);
      })
      .finally(() => setLoading(false));
  }, []);

  const handleReviewClick = (loan) => {
    setSelectedLoan(loan);
    setRemark("");
    setShowModal(true);
    setMessage("");
  };

  const handleSubmitReview = async () => {
    if (!remark.trim()) {
      setMessage("Remark is required.");
      return;
    }
    setSubmitting(true);
    const token = localStorage.getItem("token");
    // For demo, use officer email from localStorage or hardcoded
    const reviewedBy = localStorage.getItem("officerEmail") || "officer@example.com";
    try {
      await axios.put(
        `http://localhost:8080/api/officer/review/${selectedLoan.id}`,
        { remark, reviewedBy },
        { headers: { Authorization: `Bearer ${token}` } }
      );
  setShowModal(false);
  setToast({ show: true, text: "Review submitted successfully.", type: "success" });
      // Refresh loans
      setLoading(true);
      axios
        .get("http://localhost:8080/api/officer/loans", {
          headers: { Authorization: `Bearer ${token}` },
        })
        .then((res) => {
          // Only show loans with status PENDING (reviewed loans will disappear)
          const pendingLoans = res.data.filter((loan) => loan.status === "PENDING");
          setLoans(pendingLoans);
        })
        .catch(() => {})
        .finally(() => setLoading(false));
    } catch (err) {
  setToast({ show: true, text: "Failed to submit review.", type: "error" });
    } finally {
      setSubmitting(false);
    }
  };

  // Hide toast after 3 seconds
  useEffect(() => {
    if (toast.show) {
      const timer = setTimeout(() => setToast({ ...toast, show: false }), 3000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  return (
    <section className="relative">
  <h3 className="text-xl font-semibold mb-4">Pending Reviews</h3>
      {/* Notification Toast */}
      {toast.show && (
        <div className={`fixed top-6 left-1/2 transform -translate-x-1/2 z-50 px-6 py-3 rounded shadow-lg font-semibold text-center transition-all
          ${toast.type === "success" ? "bg-green-600 text-white" : "bg-red-600 text-white"}`}
        >
          {toast.text}
        </div>
      )}

      {loading ? (
        <div className="text-gray-500">Loading...</div>
      ) : loans.length === 0 ? (
        <div className="text-gray-500">No pending approvals found.</div>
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
                <th className="px-4 py-2 text-center font-bold text-blue-700">Aadhaar Number</th>
                <th className="px-4 py-2 text-center font-bold text-blue-700">PAN Number</th>
                <th className="px-4 py-2 text-center font-bold text-blue-700">Monthly Income</th>
                <th className="px-4 py-2 text-center font-bold text-blue-700">Action</th>
              </tr>
            </thead>
            <tbody>
              {loans.map((loan) => (
                <tr key={loan.id} className="hover:bg-blue-50 even:bg-gray-50">
                  <td className="px-4 py-2 text-center">{loan.id}</td>
                  <td className="px-4 py-2 text-center">{loan.applicantName || loan.user?.name || "N/A"}</td>
                  <td className="px-4 py-2 text-center">{loan.amount}</td>
                  <td className="px-4 py-2 text-center">{loan.termMonths}</td>
                  <td className="px-4 py-2 text-center">{loan.purpose || "N/A"}</td>
                  <td className="px-4 py-2 text-center">{loan.aadhaarNumber || "N/A"}</td>
                  <td className="px-4 py-2 text-center">{loan.panNumber || "N/A"}</td>
                  <td className="px-4 py-2 text-center">{loan.monthlyIncome || "N/A"}</td>
                  <td className="px-4 py-2 text-center">
                    <button
                      className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 shadow"
                      onClick={() => handleReviewClick(loan)}
                    >
                      Review
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Review Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
            <h4 className="text-lg font-bold mb-2">Review Loan #{selectedLoan?.id}</h4>
            <div className="mb-4">
              <label className="block mb-1 font-medium">Remark</label>
              <textarea
                className="w-full border rounded p-2"
                rows={3}
                value={remark}
                onChange={e => setRemark(e.target.value)}
                disabled={submitting}
              />
            </div>
            {message && <div className="mb-2 text-red-600">{message}</div>}
            <div className="flex gap-2 justify-end">
              <button
                className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
                onClick={() => setShowModal(false)}
                disabled={submitting}
              >Cancel</button>
              <button
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                onClick={handleSubmitReview}
                disabled={submitting}
              >{submitting ? "Submitting..." : "Submit Review"}</button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default PendingReviews;