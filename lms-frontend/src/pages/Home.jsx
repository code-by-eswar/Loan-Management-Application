
import React from "react";

const Home = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-6 py-4 bg-white shadow-md">
        <div className="flex items-center gap-2">
          {/* Logo removed */}
          <span className="text-xl font-bold text-blue-700">LoanMS</span>
        </div>
        <div className="flex gap-6">
          <a href="/" className="text-gray-700 hover:text-blue-600 font-medium mt-2">Home</a>
          <a href="/login" className="bg-blue-600 text-white px-4 py-2 rounded font-medium shadow hover:bg-blue-700 transition">Login/Signup</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center justify-between px-6 py-12 md:py-20 bg-gradient-to-r from-blue-100 to-indigo-100">
        <div className="max-w-xl mb-8 md:mb-0">
          <h1 className="text-4xl md:text-5xl font-extrabold text-blue-800 mb-6">Manage Your Loans Effortlessly</h1>
          <p className="text-lg text-gray-700 mb-8">A modern platform to apply for loans, track your EMIs, and access your account securely—all in one place.</p>
          <div className="flex gap-4">
            <a href="/signup" className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold shadow hover:bg-blue-700 transition">Get Started</a>
            <a href="/login" className="bg-white border border-blue-600 text-blue-600 px-6 py-3 rounded-lg font-semibold shadow hover:bg-blue-50 transition">Login</a>
          </div>
        </div>
        {/* Hero image removed */}
      </section>

      {/* Features Section */}
      <section className="px-6 py-12 md:py-16 bg-white">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="bg-blue-50 rounded-lg p-6 shadow">
            <div className="text-blue-600 mb-4">
              {/* Heroicon: Credit Card */}
              <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <rect x="2" y="5" width="20" height="14" rx="2" strokeWidth="2" stroke="currentColor" fill="none" />
                <rect x="2" y="9" width="20" height="2" fill="currentColor" />
                <rect x="6" y="15" width="4" height="2" rx="1" fill="currentColor" />
              </svg>
            </div>
            <h3 className="text-lg font-bold mb-2">Apply for Loan</h3>
            <p className="text-gray-600">Quickly submit your loan application online and get instant updates.</p>
          </div>
          <div className="bg-blue-50 rounded-lg p-6 shadow">
            <div className="text-blue-600 mb-4">
              {/* Heroicon: Chart Bar */}
              <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <rect x="3" y="13" width="4" height="8" rx="1" fill="currentColor" />
                <rect x="9" y="9" width="4" height="12" rx="1" fill="currentColor" />
                <rect x="15" y="5" width="4" height="16" rx="1" fill="currentColor" />
              </svg>
            </div>
            <h3 className="text-lg font-bold mb-2">Track EMIs</h3>
            <p className="text-gray-600">Monitor your EMI schedule and payment status with ease.</p>
          </div>
          <div className="bg-blue-50 rounded-lg p-6 shadow">
            <div className="text-blue-600 mb-4">
              {/* Heroicon: Lock Closed */}
              <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <rect x="5" y="11" width="14" height="8" rx="2" strokeWidth="2" stroke="currentColor" fill="none" />
                <path d="M7 11V7a5 5 0 0110 0v4" strokeWidth="2" stroke="currentColor" fill="none" />
                <circle cx="12" cy="15" r="1.5" fill="currentColor" />
              </svg>
            </div>
            <h3 className="text-lg font-bold mb-2">Secure Access</h3>
            <p className="text-gray-600">Your data is protected with industry-standard security measures.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t mt-auto py-6 px-6 text-center text-gray-600">
        Contact: support@loanms.com | &copy; {new Date().getFullYear()} LoanMS
      </footer>
    </div>
  );
};

export default Home;



