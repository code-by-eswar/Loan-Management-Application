import React from 'react';
import { useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/');
  };

  const sidebarItems = [
    'User Management',
    'Loan Applications',
    'Loan Disbursement',
    'Repayment Tracking',
    'Analytics & Reports',
    'Notifications',
    'Document Verification',
    'Loan Product Management',
    'Transaction Logs',
    'Role & Access Control',
    'System Settings',
  ];

  const handleItemClick = () => {
    navigate('/not-found');
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 font-sans">
      {/* Sidebar */}
      <aside className="w-72 bg-white shadow-xl p-6 border-r border-gray-200 animate-slide-up">
        <h2 className="text-3xl font-extrabold text-blue-700 mb-6 text-center">Admin Panel</h2>
        <ul className="space-y-4">
          {sidebarItems.map((item, index) => (
            <li
              key={index}
              onClick={handleItemClick}
              className="px-4 py-2 rounded-lg hover:bg-blue-100 hover:text-blue-700 transition cursor-pointer font-medium"
            >
              {item}
            </li>
          ))}
          <li className="pt-4">
            <button
              onClick={handleLogout}
              className="w-full bg-red-500 text-white font-semibold py-2 rounded-lg hover:bg-red-600 transition duration-300"
            >
              Logout
            </button>
          </li>
        </ul>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-12 animate-fade-in">
        <div className="bg-white shadow-md rounded-lg p-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Welcome, Admin 👋</h1>
          <p className="text-lg text-gray-600">
            Select a section from the sidebar to manage the system efficiently and securely.
          </p>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
