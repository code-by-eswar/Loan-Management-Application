import axios from "axios";
import { useEffect, useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import LoanTrackerModal from "./LoanTrackerModal";
import {
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { motion, AnimatePresence } from "framer-motion";
import { Loader2, CheckCircle, Eye } from "lucide-react";
import Confetti from "react-confetti";
 
const STATUS_COLORS = {
  PENDING: "#fbbf24",
  REVIEWED: "#3b82f6",
  APPROVED: "#22c55e",
  REJECTED: "#ef4444",
};
 
const STATUSES = ["ALL", "PENDING", "REVIEWED", "APPROVED", "REJECTED"];
 
const STATUS_BUTTON_CLASSES = {
  ALL: "bg-gray-500 text-white",
  PENDING: "bg-yellow-500 text-white",
  REVIEWED: "bg-blue-500 text-white",
  APPROVED: "bg-green-500 text-white",
  REJECTED: "bg-red-500 text-white",
};
 
// ✅ Animated Download Button
const AnimatedDownloadButton = ({ loan, onDownload, setGenerating }) => {
  const [status, setStatus] = useState("idle"); // idle | loading | success
  const [showConfetti, setShowConfetti] = useState(false);
 
  const handleClick = async () => {
    if (status === "loading") return;
 
    if (loan.status !== "APPROVED") {
      toast.error(
        "Unable to download because your loan is not yet sanctioned.",
        {
          position: "top-center",
          autoClose: 4000,
        }
      );
      return;
    }
 
    setStatus("loading");
    setGenerating(true); // show overlay
 
    // 🔹 Wait for animation steps (3s) before download
    setTimeout(async () => {
      const success = await onDownload(loan);
 
      if (success) {
        setStatus("success");
        setShowConfetti(true);
 
        toast.success("Sanction Letter Downloaded Successfully ✅", {
          autoClose: 3000,
          style: { background: "#10b981", color: "#fff", fontWeight: "600" },
          icon: "📄",
        });
 
        setTimeout(() => {
          setShowConfetti(false);
          setStatus("idle");
          setGenerating(false);
        }, 3000);
      } else {
        setStatus("idle");
        setGenerating(false);
        toast.error("Failed to download sanction letter ❌", {
          position: "top-center",
          autoClose: 4000,
        });
      }
    }, 6000);
  };
 
  return (
    <div className="relative flex items-center justify-center">
      {showConfetti && (
        <Confetti
          numberOfPieces={200}
          recycle={false}
          gravity={0.4}
          className="absolute inset-0 w-full h-full pointer-events-none"
        />
      )}
 
      <motion.button
        onClick={handleClick}
        disabled={status === "loading"}
        whileTap={{ scale: 0.95 }}
        className={`
          flex items-center justify-center px-4 py-1 rounded-lg font-medium relative overflow-hidden
          ${
            status === "loading"
              ? "bg-gradient-to-r from-blue-500 via-indigo-500 to-blue-500 animate-pulse"
              : "bg-blue-600 hover:bg-blue-700"
          }
          text-white shadow-md
        `}
      >
        {status === "idle" && "Download"}
        {status === "loading" && (
          <motion.div
            className="flex items-center gap-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <Loader2 className="animate-spin w-4 h-4" />
            <span>Generating...</span>
          </motion.div>
        )}
        <AnimatePresence>
          {status === "success" && (
            <motion.div
              className="flex items-center gap-2 text-green-400"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <CheckCircle className="w-5 h-5" />
              <span>Ready!</span>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  );
};
 
const LoanStatus = () => {
  const [loans, setLoans] = useState([]);
  const [filterStatus, setFilterStatus] = useState("ALL");
  const [generating, setGenerating] = useState(false);
  const [selectedLoan, setSelectedLoan] = useState(null); // For tracking modal
 
  const fetchLoans = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get("http://localhost:8080/api/user/loans", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setLoans(response.data);
    } catch (error) {
      console.error("Error fetching loans:", error);
    }
  };
 
  useEffect(() => {
    fetchLoans();
  }, []);
 
  const handleDownload = async (loan) => {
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
      link.setAttribute(
        "download",
        `sanction_letter_${loan.productName || "loan"}_${loan.loanId}.pdf`
      );
      document.body.appendChild(link);
      link.click();
      link.remove();
 
      return true;
    } catch (error) {
      console.error(
        "Error downloading sanction letter:",
        error.response || error
      );
      return false;
    }
  };
 
  const filteredLoans =
    filterStatus === "ALL"
      ? loans
      : loans.filter((loan) => loan.status === filterStatus);
 
  const statusCounts = ["PENDING", "REVIEWED", "APPROVED", "REJECTED"].map(
    (status) => ({
      name: status,
      value: loans.filter((loan) => loan.status === status).length,
    })
  );
 
  return (
    <div className="p-6 max-w-7xl mx-auto relative">
      <ToastContainer />
      <h2 className="text-2xl font-semibold text-blue-800 mb-6">
        Your Loan Applications
      </h2>
 
      {/* 🎬 Fullscreen Overlay when Generating */}
      <AnimatePresence>
        {generating && (
          <motion.div
            className="fixed inset-0 bg-black bg-opacity-70 flex flex-col items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 120, damping: 15 }}
              className="flex flex-col items-center"
            >
              <div className="rounded-2xl bg-white p-6 shadow-lg flex flex-col items-center">
                <motion.div
                  initial={{ y: -30, opacity: 0 }}
                  animate={{ y: [0, -10, 0], opacity: 1 }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                >
                  <Loader2 className="w-16 h-16 text-blue-500 animate-spin" />
                </motion.div>
 
                {/* Steps */}
                <motion.p
                  className="mt-6 text-lg font-semibold text-gray-700"
                  key="step-1"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: [0, 1, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  Collecting Loan Details…
                </motion.p>
                <motion.p
                  className="mt-2 text-lg font-semibold text-gray-700"
                  key="step-2"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: [0, 1, 0] }}
                  transition={{ duration: 3, delay: 1, repeat: Infinity }}
                >
                  Generating Sanction Letter…
                </motion.p>
                <motion.p
                  className="mt-2 text-lg font-semibold text-gray-700"
                  key="step-3"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: [0, 1, 0] }}
                  transition={{ duration: 3, delay: 2, repeat: Infinity }}
                >
                  Finalizing Document…
                </motion.p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
 
      {/* Filter Buttons */}
      <div className="mb-6 flex gap-4 flex-wrap">
        {STATUSES.map((status) => (
          <button
            key={status}
            onClick={() => setFilterStatus(status)}
            className={`px-4 py-2 rounded font-medium transition ${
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
              label={({ name, value }) =>
                value > 0 ? `${name}: ${value}` : null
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
                <th className="px-6 py-3 text-left">Sanction Letter</th>
                <th className="px-6 py-3 text-left">Tracking</th>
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
                  <td className="px-6 py-3">{loan.createdAt}</td>
                  <td className="px-6 py-3">
                    <AnimatedDownloadButton
                      loan={loan}
                      onDownload={handleDownload}
                      setGenerating={setGenerating}
                    />
                  </td>
                  <td className="px-6 py-3">
                    <button
                      onClick={() => setSelectedLoan(loan)}
                      className="p-2 bg-blue-600 text-white rounded-full hover:bg-blue-700"
                    >
                      <Eye className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
 
      {/* Loan Tracking Modal */}
      <LoanTrackerModal
        loan={selectedLoan}
        onClose={() => setSelectedLoan(null)}
      />
    </div>
  );
};
 
export default LoanStatus;