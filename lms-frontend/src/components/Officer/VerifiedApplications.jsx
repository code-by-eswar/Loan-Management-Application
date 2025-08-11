import React, { useEffect, useState } from "react";
import axios from "axios";

const VerifiedApplications = () => {
  const [loans, setLoans] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");

    axios
      .get("http://localhost:8080/api/officer/loans", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        const verified = res.data.filter(
          (loan) =>
            (loan.status === "REVIEWED" || loan.status==="APPROVED" )&&
            loan.reviewedBy !== null &&
            loan.officerRemark !== null
        );

        setLoans(verified);
      })
      .catch(() => setLoans([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section>
      <h3 className="text-xl font-semibold mb-4">Verified Applications</h3>
      {loading ? (
        <div className="text-gray-500">Loading...</div>
      ) : loans.length === 0 ? (
        <div className="text-gray-500">No verified applications found.</div>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white rounded shadow">
            <thead className="bg-blue-100">
              <tr>
                <th className="px-4 py-2 text-center font-bold text-blue-700">
                  ID
                </th>
                <th className="px-4 py-2 text-center font-bold text-blue-700">
                  Applicant
                </th>
                <th className="px-4 py-2 text-center font-bold text-blue-700">
                  Amount
                </th>
                <th className="px-4 py-2 text-center font-bold text-blue-700">
                  Term
                </th>
                <th className="px-4 py-2 text-center font-bold text-blue-700">
                  Remark
                </th>
                <th className="px-4 py-2 text-center font-bold text-blue-700">
                  Reviewed By
                </th>
              </tr>
            </thead>
            <tbody>
              {loans.map((loan) => (
                <tr key={loan.id} className="hover:bg-blue-50 even:bg-gray-50">
                  <td className="px-4 py-2 text-center">{loan.id}</td>
                  <td className="px-4 py-2 text-center">
                    {loan.user?.name || "N/A"}
                  </td>
                  <td className="px-4 py-2 text-center">{loan.amount}</td>
                  <td className="px-4 py-2 text-center">{loan.termMonths}</td>
                  <td className="px-4 py-2 text-center">
                    {loan.officerRemark}
                  </td>
                  <td className="px-4 py-2 text-center">
                    {loan.reviewedBy?.name || loan.reviewedBy?.email || "N/A"}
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

export default VerifiedApplications;
