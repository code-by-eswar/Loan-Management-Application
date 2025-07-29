import axios from 'axios';
import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const Otp = () => {
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  // Get email and role from route state
  const { email, role } = location.state || {};

  const handleVerify = async () => {
    if (!otp) {
      setError('Please enter the OTP');
      return;
    }

    try {
      const response = await axios.post('http://localhost:8080/api/auth/verify-otp', {
        email,
        role,
        otp,
      });

      if (response.status === 200) {
        setError('');
        if (role === 'BORROWER') navigate('/userdashboard');
        else if (role === 'ADMIN') navigate('/admindashboard');
        else if (role === 'OFFICER') navigate('/loanofficerdashboard');
        else navigate('/');
      } else {
        setError('Invalid OTP');
      }
    } catch (err) {
      console.error(err);
      setError(err.response?.data || 'OTP verification failed');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-md">
        <h2 className="text-2xl font-semibold text-center mb-6">Enter OTP</h2>
        <input
          type="text"
          placeholder="OTP"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          className="w-full px-4 py-2 mb-4 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          onClick={handleVerify}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded transition duration-200"
        >
          Verify OTP
        </button>
        {error && <p className="text-red-600 mt-4 text-center font-medium">{error}</p>}
      </div>
    </div>
  );
};

export default Otp;