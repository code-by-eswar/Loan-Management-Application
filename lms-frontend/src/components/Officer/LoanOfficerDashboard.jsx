import React from 'react';
import { useNavigate } from 'react-router-dom';

const LoanOfficerDashboard = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/');
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-md p-6">
        <h2 className="text-2xl font-bold text-green-700 mb-6">Loan Officer</h2>
        <ul className="space-y-3 text-gray-700">
          <li className="hover:text-green-600 cursor-pointer transition">Total Loan Applications</li>
          <li className="hover:text-green-600 cursor-pointer transition">Pending Approvals</li>
          <li className="hover:text-green-600 cursor-pointer transition">Verified Applications</li>
          <li className="hover:text-green-600 cursor-pointer transition">Loan Disbursements</li>
          <li className="hover:text-green-600 cursor-pointer transition">Rejected Applications</li>
          <li className="hover:text-green-600 cursor-pointer transition">Customer Documents</li>
          <li className="hover:text-green-600 cursor-pointer transition">Reports</li>
          <li className="hover:text-green-600 cursor-pointer transition">Support Requests</li>
          <li>
            <button
              onClick={handleLogout}
              className="w-full mt-4 bg-red-500 text-white py-2 rounded hover:bg-red-600 transition"
            >
              Logout
            </button>
          </li>
        </ul>
      </aside>

      {/* Main content */}
      <main className="flex-1 p-10 animate-fade-in">
        <h1 className="text-3xl font-semibold text-gray-800 mb-4">Welcome, Loan Officer</h1>
        <p className="text-gray-600">Use the sidebar to manage loan applications and disbursements.</p>
      </main>
    </div>
  );
};

export default LoanOfficerDashboard;
