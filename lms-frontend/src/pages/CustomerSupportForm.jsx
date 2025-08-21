import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

export default function CustomerSupportForm() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    mobile: "",
    email: "",
    query: "",
  });

  const [toast, setToast] = useState({ show: false, ok: true, msg: "" });

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const validate = () => {
    const nameOk = form.name.trim().length > 0;
    const mobileOk = /^[0-9]{10}$/.test(form.mobile.trim());
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim());
    return { nameOk, mobileOk, emailOk, all: nameOk && mobileOk && emailOk };
  };

  const notify = (ok, msg) => {
    setToast({ show: true, ok, msg });
    setTimeout(() => setToast((t) => ({ ...t, show: false })), 4000);
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const v = validate();
    if (!v.all) {
      let msg = "Please fix: ";
      const parts = [];
      if (!v.nameOk) parts.push("Name");
      if (!v.mobileOk) parts.push("Mobile (10 digits only)");
      if (!v.emailOk) parts.push("Email");
      msg += parts.join(", ");
      notify(false, msg);
      return;
    }

    try {
      await axios.post("http://localhost:8080/api/support/submit", form);
      notify(true, "We’ll get back to you. Your response is recorded.");
      setForm({ name: "", mobile: "", email: "", query: "" });
      setTimeout(() => {
        navigate("/");
      }, 1500); // Redirect after 1.5 seconds
    } catch (error) {
      notify(false, "Submission failed. Please try again.");
      console.error("API Error:", error);
    }
  };

  return (
    <div className="min-h-screen background-image">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-6 py-4 bg-white shadow-md sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <span className="text-xl font-bold text-blue-700">LoanMS</span>
        </div>
        <div className="flex gap-6">
          <Link to="/" className="text-gray-700 hover:text-blue-600 font-medium mt-2">Home</Link>
          <Link to="/support" className="text-gray-700 hover:text-blue-600 font-medium mt-2">Support</Link>
          <Link to="/login" className="bg-blue-600 text-white px-4 py-2 rounded font-medium shadow hover:bg-blue-700 transition">Login/Signup</Link>
        </div>
      </nav>

      {/* Form */}
      <div className="flex items-center justify-center p-4 min-h-[calc(100vh-80px)]">
        <div className="w-full max-w-md bg-white rounded-xl p-8 border border-black/10 shadow-xl hover:shadow-2xl transition-all duration-300">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">Customer Support</h2>
          <p className="text-center text-gray-500 mb-8">Tell us your details. We’ll reach out shortly.</p>

          <form onSubmit={onSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={onChange}
                placeholder="Your full name"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Mobile</label>
              <input
                type="tel"
                name="mobile"
                value={form.mobile}
                onChange={onChange}
                placeholder="Enter 10-digit mobile number"
                inputMode="numeric"
                pattern="[0-9]{10}"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={onChange}
                placeholder="you@example.com"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Write a query <span className="text-gray-400">(optional)</span>
              </label>
              <textarea
                name="query"
                value={form.query}
                onChange={onChange}
                placeholder="How can we help you?"
                rows={4}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 transition resize-y"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 px-4 rounded-lg font-semibold text-white bg-blue-600 hover:bg-blue-700 transition duration-300"
            >
              Submit
            </button>
          </form>
        </div>
      </div>

      {/* Toast Message */}
      {toast.show && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-full max-w-md px-4">
          <div
            className={`rounded-lg p-4 text-white shadow-lg flex items-center ${toast.ok ? "bg-emerald-600" : "bg-red-600"}`}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6 mr-2 flex-shrink-0"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
            >
              {toast.ok ? (
                <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              ) : (
                <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              )}
            </svg>
            <span className="flex-grow">{toast.msg}</span>
            <button onClick={() => setToast((t) => ({ ...t, show: false }))} className="ml-2 hover:opacity-90">
              ✕
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
