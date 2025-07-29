import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';

const Otp = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const { email, role } = location.state || {};

  const [otp, setOtp] = useState('');
  const [notification, setNotification] = useState('');
  const [error, setError] = useState(false);

  const showNotification = (message, isError = false) => {
    setNotification(message);
    setError(isError);
    setTimeout(() => setNotification(''), 3000);
  };

  const handleOtpChange = (e) => {
    setOtp(e.target.value);
  };

  const handleValidateOtp = async () => {
    if (!email || !otp) {
      showNotification('Missing email or OTP', true);
      return;
    }

    try {
      const response = await axios.post('http://localhost:8080/api/auth/verify-otp', {
        email,
        otp,
      });

      if (response?.data?.includes('successful')) {
        showNotification('OTP verified successfully!', false);

        setTimeout(() => {
          if (role === 'BORROWER') {
            navigate('/userdashboard');
          } else if (role === 'ADMIN') {
            navigate('/admindashboard');
          } else if (role === 'OFFICER') {
            navigate('/loanofficerdashboard');
          }
        }, 1000);
      } else {
        showNotification('Invalid OTP. Please try again.', true);
      }
    } catch (err) {
      showNotification('Error verifying OTP. Please try again.', true);
      console.error('OTP validation error:', err);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-sm relative">
        {notification && (
          <div
            className={`absolute top-[-3rem] left-1/2 transform -translate-x-1/2 px-4 py-2 rounded-lg text-white shadow-md animate-fade-in 
              ${error ? 'bg-red-500' : 'bg-green-500'}`}
          >
            {notification}
          </div>
        )}

        <h2 className="text-2xl font-bold text-center text-blue-600 mb-6">Enter OTP</h2>

        <input
          type="text"
          value={otp}
          onChange={handleOtpChange}
          placeholder="Enter OTP"
          className="w-full border border-gray-300 rounded-lg px-4 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        <button
          onClick={handleValidateOtp}
          className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg font-semibold transition duration-300"
        >
          Validate OTP
        </button>
      </div>
    </div>
  );
};

export default Otp;
