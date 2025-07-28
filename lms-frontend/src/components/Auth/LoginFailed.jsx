import React from 'react';

const LoginFailed = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-red-50 animate-fade-in">
      <div className="text-center p-8 bg-white rounded-lg shadow-lg border border-red-200">
        <h1 className="text-3xl font-bold text-red-600 mb-4">Login Failed</h1>
        <p className="text-gray-700">Invalid credentials. Please try again or register.</p>
      </div>
    </div>
  );
};

export default LoginFailed;
