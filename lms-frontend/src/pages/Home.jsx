import React from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();

  const handleLoginClick = () => {
    navigate('/login');
  };

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-indigo-50 via-sky-100 to-teal-50 text-gray-800 animate-fade-in">

  {/* Navbar */}
  <nav className="flex justify-between items-center bg-gray-800 text-white px-6 py-4 shadow-md">
    <h1 className="text-2xl font-bold">Loan Management System</h1>
    <button
      onClick={handleLoginClick}
      className="bg-indigo-400 text-white px-4 py-2 rounded-md font-semibold hover:bg-indigo-500 transition duration-300"
    >
      Login / Register
    </button>
  </nav>

  {/* Hero Section */}
  <main className="flex-grow flex flex-col justify-center items-center text-center px-6 py-16">
    <h2 className="text-4xl md:text-5xl font-bold mb-6 text-indigo-600 animate-slide-down">
      Welcome to Our Loan Management Portal
    </h2>
    <p className="text-lg md:text-xl max-w-2xl text-gray-700 leading-relaxed animate-fade-in-slow">
      Simplify loan applications, approvals, EMI tracking, and account management.
      Built for borrowers, officers, and admins — secure and efficient.
    </p>
    <button
      onClick={handleLoginClick}
      className="mt-8 bg-indigo-500 text-white px-6 py-3 rounded-full font-semibold hover:bg-indigo-600 transition duration-300 animate-bounce-in"
    >
      Get Started
    </button>
  </main>

  {/* Footer */}
  <footer className="bg-gray-800 text-white text-center py-4 text-sm">
    &copy; {new Date().getFullYear()} Loan Management System. All rights reserved.
  </footer>
</div>

  );
};

export default Home;
