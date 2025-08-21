import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle, Clock } from "lucide-react";
 
const LoanTrackerModal = ({ loan, onClose }) => {
  if (!loan) return null;
 
  const stages = [
    { label: "Application Submitted" },
    {
      label: "Officer Review",
      date: loan.reviewedAt,
      remarks: loan.reviewRemarks,
    },
    { label: "Credit Verification", date: loan.creditCheckAt },
    { label: "Approval Pending", date: loan.approvalPendingAt },
    {
      label: loan.status === "APPROVED" ? "Approved" : "Rejected",
      date: loan.status === "APPROVED" ? loan.approvedAt : loan.rejectedAt,
      reason: loan.status === "REJECTED" ? loan.rejectionReason : undefined,
    },
  ];
 
  const stageOrder = stages.map((s) => s.label);
 
  const getStageStatus = (stage, idx) => {
    if (loan.status === "REJECTED") {
      if (stage.label === "Rejected") return "rejected";
      return stageOrder.indexOf(stage.label) < stageOrder.indexOf("Rejected")
        ? "done"
        : "upcoming";
    }
    if (loan.status === "APPROVED") {
      if (stage.label === "Approved") return "done";
      return stageOrder.indexOf(stage.label) < stageOrder.indexOf("Approved")
        ? "done"
        : "upcoming";
    }
    if (loan.status === "REVIEWED") {
      if (stage.label === "Officer Review") return "done";
      return stageOrder.indexOf(stage.label) <
        stageOrder.indexOf("Officer Review")
        ? "done"
        : "upcoming";
    }
    if (loan.status === "PENDING") {
      if (stage.label === "Application Submitted") return "done";
      return stageOrder.indexOf(stage.label) <
        stageOrder.indexOf("Officer Review")
        ? "done"
        : "upcoming";
    }
    if (stage.date) return "done";
    if (idx === stages.findIndex((s) => !s.date)) return "current";
    return "upcoming";
  };
 
  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <motion.div
          className="bg-white rounded-2xl shadow-xl p-6 max-w-md w-full overflow-y-auto relative"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.8, opacity: 0 }}
        >
          <button
            onClick={onClose}
            className="absolute top-3 right-3 text-gray-500 hover:text-gray-800"
          >
            <X className="w-6 h-6" />
          </button>
 
          <h3 className="text-2xl font-bold text-blue-800 mb-6 text-center">
            Loan Tracking - {loan.loanId}
          </h3>
 
          <div className="relative pl-8">
            {/* Vertical line with animated segments */}
            <div className="absolute left-3 top-0 bottom-0 w-1 bg-gray-300 rounded">
              {stages.map((stage, idx) => {
                const status = getStageStatus(stage, idx);
                const isLastDone =
                  status === "done" &&
                  (idx === stages.length - 1 ||
                    getStageStatus(stages[idx + 1], idx + 1) !== "done");
 
                if (status === "done" && !isLastDone) {
                  return (
                    <motion.div
                      key={idx}
                      className="absolute left-0 w-1 bg-green-500 rounded"
                      style={{ top: `${idx * 4.5}rem` }}
                      initial={{ height: 0 }}
                      animate={{ height: "4.5rem" }}
                      transition={{ duration: 0.5, delay: idx * 0.15 }}
                    />
                  );
                }
                return null;
              })}
            </div>
 
            {/* Stages */}
            {stages.map((stage, idx) => {
              const status = getStageStatus(stage, idx);
              const colors = {
                done: "bg-green-500 border-green-500",
                current: "bg-blue-500 border-blue-500",
                upcoming: "bg-white border-gray-300",
                rejected: "bg-red-500 border-red-500",
              };
 
              return (
                <motion.div
                  key={idx}
                  className="flex items-start gap-4 relative mb-6"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    delay: idx * 0.15,
                    type: "spring",
                    stiffness: 100,
                  }}
                >
                  <div className="relative z-10">
                    <motion.div
                      className={`w-6 h-6 rounded-full border-2 ${colors[status]} flex items-center justify-center`}
                      animate={
                        status === "current"
                          ? { scale: [1, 1.3, 1], opacity: [1, 0.7, 1] }
                          : { scale: 1, opacity: 1 }
                      }
                      transition={{
                        duration: 1.2,
                        repeat: status === "current" ? Infinity : 0,
                      }}
                    >
                      {status === "done" && (
                        <CheckCircle className="w-4 h-4 text-white" />
                      )}
                      {status === "current" && (
                        <Clock className="w-4 h-4 text-white" />
                      )}
                      {status === "rejected" && (
                        <X className="w-4 h-4 text-white" />
                      )}
                    </motion.div>
                  </div>
 
                  <motion.div
                    className="flex flex-col ml-2"
                    whileHover={{ scale: 1.02 }}
                    transition={{ type: "spring", stiffness: 150 }}
                  >
                    <p
                      className={`font-medium text-lg ${
                        status === "done"
                          ? "text-green-600"
                          : status === "current"
                          ? "text-blue-600"
                          : status === "rejected"
                          ? "text-red-600"
                          : "text-gray-400"
                      }`}
                    >
                      {stage.label}
                    </p>
                    {stage.date && status !== "upcoming" && (
                      <span className="text-sm text-gray-500">
                        Date: {new Date(stage.date).toLocaleDateString()}
                      </span>
                    )}
                    {stage.remarks && (
                      <span className="text-sm text-gray-500">
                        {stage.remarks}
                      </span>
                    )}
                    {stage.reason && (
                      <span className="text-sm text-red-500">
                        {stage.reason}
                      </span>
                    )}
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
 
export default LoanTrackerModal;
 
 