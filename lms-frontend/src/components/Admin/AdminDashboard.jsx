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
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-md p-4 flex flex-col">
        <h2 className="text-2xl font-bold text-blue-800 mb-8 px-2 pt-4">Admin Panel</h2>
        
        <nav className="flex-1">
          <ul className="space-y-2">
            {sidebarItems.map((item, index) => (
              <li key={index}>
                <button
                  onClick={handleItemClick}
                  className="w-full text-left px-4 py-3 rounded-md hover:bg-blue-50 hover:text-blue-700 transition-colors duration-200 text-gray-700 font-medium"
                >
                  {item}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="p-2">
          <button
            onClick={handleLogout}
            className="w-full bg-red-500 hover:bg-red-600 text-white font-medium py-2 px-4 rounded-md transition-colors duration-200"
          >
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        <div className="bg-white rounded-lg shadow-sm p-6 max-w-4xl">
          <h1 className="text-3xl font-bold text-gray-800 mb-3">Welcome, Admin 👋</h1>
          <p className="text-gray-600">
            Select a section from the sidebar to manage the system efficiently and securely.
          </p>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;