import axios from 'axios';
import React, { useEffect, useState, useContext } from 'react';

import { AuthContext } from '../../context/AuthContext';

const PAGE_SIZE = 8;

const formatDate = (dateStr) => {
  if (!dateStr || isNaN(new Date(dateStr))) return '—';
  return new Date(dateStr).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
};

const formatAmount = (amt) => {
  if (amt == null || isNaN(amt)) return '₹0';
  return amt.toLocaleString('en-IN', { style: 'currency', currency: 'INR' });
};

// Move API call here
const getEmiSchedule = async (userId) => {
  try {
    const token = localStorage.getItem('token');
    const response = await axios.get(`/api/user/emis/user/${userId}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching EMI schedule:', error);
    return [];
  }
};

const EMISchedule = () => {
  const [emiList, setEmiList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchLoanId, setSearchLoanId] = useState('');
  const [message, setMessage] = useState('');
  const { userId } = useContext(AuthContext);

  // Track paid EMIs locally
  const [paidEmis, setPaidEmis] = useState({});

  useEffect(() => {
    const fetchData = async () => {
      try {
        if (!userId) {
          setEmiList([]);
          setLoading(false);
          return;
        }

        const response = await getEmiSchedule(userId);

        setEmiList(response || []);
      } catch (error) {
        console.error('Error fetching EMI Schedule:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [userId]);

  // Handle pay button click (frontend only)
  const handlePay = (emiId) => {
    setEmiList((prevList) =>
      prevList.map((emi) =>
        emi.id === emiId ? { ...emi, status: 'PAID', paidAt: new Date() } : emi
      )
    );

    setMessage(`EMI with ID ${emiId} marked as PAID`);

    setTimeout(() => setMessage(''), 3000); // Hide message after 3s
  };

  // Handle payment button click
  const handleMakePayment = (emiId) => {
    setPaidEmis((prev) => ({ ...prev, [emiId]: true }));
    setMessage('Payment done');
    setEmiList((prevList) =>
      prevList.map((emi) =>
        emi.id === emiId
          ? { ...emi, status: 'PAID', paidAt: new Date().toISOString() }
          : emi
      )
    );
    setTimeout(() => setMessage(''), 2000); // Hide message after 2s
  };

  // Filter EMIs by loan ID
  const filteredEmis = emiList.filter((emi) => {
    const loanId = emi.loanId || emi.loan_id || (emi.loan && emi.loan.id) || '';

    if (!searchLoanId) return true;

    return loanId.toString().includes(searchLoanId.trim());
  });

  const totalPages = Math.ceil(filteredEmis.length / PAGE_SIZE);

  const paginatedEmis = filteredEmis.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  const getEmiStatus = (emi) => {
    if (emi.status === 'PAID') return 'PAID';

    const dueDate = new Date(emi.dueDate);

    const today = new Date();

    dueDate.setHours(0, 0, 0, 0);

    today.setHours(0, 0, 0, 0);

    const overdueDate = new Date(dueDate);

    overdueDate.setDate(dueDate.getDate() + 1);

    if (emi.status !== 'PAID' && overdueDate <= today) return 'OVERDUE';

    return emi.status;
  };

  return (
    <div className="p-6 text-gray-800">
      <h2 className="text-2xl font-semibold text-blue-800 mb-6">EMI Schedule</h2>

      {/* Search Filter */}
      <div className="mb-4 flex items-center">
        <label htmlFor="searchLoanId" className="mr-2 font-medium text-gray-700">
          Search by Loan ID:
        </label>
        <input
          id="searchLoanId"
          type="text"
          value={searchLoanId}
          onChange={(e) => {
            setSearchLoanId(e.target.value);
            setCurrentPage(1);
          }}
          className="border rounded px-3 py-1 focus:outline-none focus:ring focus:border-blue-300"
          placeholder="Enter Loan ID"
        />
      </div>

      {message && (
        <div className="mb-4 p-2 rounded bg-green-50 text-green-700 font-medium">
          {message}
        </div>
      )}

      {loading ? (
        <p>Loading...</p>
      ) : filteredEmis.length === 0 ? (
        <div className="bg-gradient-to-r from-blue-100 to-indigo-100 rounded-xl p-6 shadow">
          <p className="text-black-700">No EMI records found.</p>
        </div>
      ) : (
        <>
          <div className="overflow-x-auto shadow-lg rounded-lg">
            <table className="min-w-full bg-white text-sm text-left">
              <thead className="bg-blue-100 text-blue-800">
                <tr>
                  <th className="px-6 py-3">EMI ID</th>
                  <th className="px-6 py-3">Loan ID</th>
                  <th className="px-6 py-3">Due Date</th>
                  <th className="px-6 py-3">Amount</th>
                  <th className="px-6 py-3">Status</th>
                  <th className="px-6 py-3">Paid At</th>
                  <th className="px-6 py-3">Payment</th> {/* New column */}
                </tr>
              </thead>
              <tbody className="text-gray-700">
                {paginatedEmis.map((emi, idx) => {
                  // Find the index of this EMI in the filteredEmis array (not just paginated)
                  const globalIdx = filteredEmis.findIndex((e) => e.id === emi.id);
                  // Check if all previous EMIs are paid
                  const canPay = filteredEmis
                    .slice(0, globalIdx)
                    .every((prevEmi) => getEmiStatus(prevEmi) === 'PAID' || paidEmis[prevEmi.id]);
                  return (
                    <tr key={emi.id} className="border-t">
                      <td className="px-6 py-4">{emi.id}</td>
                      <td className="px-6 py-4">
                        {emi.loanId || emi.loan_id || (emi.loan && emi.loan.id) || '—'}
                      </td>
                      <td className="px-6 py-4">{formatDate(emi.dueDate)}</td>
                      <td className="px-6 py-4">{formatAmount(emi.amount)}</td>
                      <td className="px-6 py-4">
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium
                          ${
                            getEmiStatus(emi) === 'PAID'
                              ? 'bg-green-100 text-green-700'
                              : getEmiStatus(emi) === 'DUE'
                              ? 'bg-yellow-100 text-yellow-700'
                              : 'bg-red-100 text-red-700'
                          }`}
                        >
                          {getEmiStatus(emi)}
                        </span>
                      </td>
                      <td className="px-6 py-4">{formatDate(emi.paidAt)}</td>
                      <td className="px-6 py-4">
                        {getEmiStatus(emi) === 'PAID' || paidEmis[emi.id] ? (
                          <span className="text-green-600 font-semibold">Paid</span>
                        ) : (
                          <button
                            className={`px-3 py-1 rounded ${
                              canPay
                                ? 'bg-blue-500 text-white hover:bg-blue-600'
                                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                            }`}
                            onClick={() => canPay && handleMakePayment(emi.id)}
                            disabled={!canPay}
                            title={!canPay ? 'Please pay previous EMIs first' : ''}
                          >
                            Make Payment
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex justify-between items-center mt-4">
            <button
              className="px-4 py-2 bg-indigo-500 text-white rounded disabled:opacity-50"
              onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
              disabled={currentPage === 1}
            >
              Previous
            </button>
            <span className="mx-2 text-sm">
              Page {currentPage} of {totalPages}
            </span>
            <button
              className="px-4 py-2 bg-indigo-500 text-white rounded disabled:opacity-50"
              onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
              disabled={currentPage === totalPages}
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default EMISchedule;

