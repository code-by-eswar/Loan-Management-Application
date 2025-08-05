import React, { useState } from "react";
import axios from "axios";

export default function ApplyLoanForm({ product, onClose }) {
  const [form, setForm] = useState({
    applicantName: "",
    dob: "",
    email: "",
    phoneNumber: "",
    aadhaarNumber: "",
    panNumber: "",
    monthlyIncome: "",
    amount: "",
    termMonths: "",
    purpose: "",
    agree: false,
  });

  const [toast, setToast] = useState({ show: false, msg: "", success: true });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.agree) {
      setToast({ show: true, msg: "Please agree to the terms.", success: false });
      return;
    }

    const payload = {
      productId: product?.id,
      applicantName: form.applicantName,
      dob: form.dob,
      email: form.email,
      phoneNumber: form.phoneNumber,
      aadhaarNumber: form.aadhaarNumber,
      panNumber: form.panNumber,
      monthlyIncome: form.monthlyIncome,
      amount: form.amount,
      termMonths: form.termMonths,
      purpose: form.purpose,
    };

    axios
      .post("http://localhost:8080/api/loans/apply", payload)
      .then(() => {
        setToast({ show: true, msg: "Loan application submitted!", success: true });
        setTimeout(() => {
          setToast({ show: false, msg: "", success: true });
          onClose();
        }, 2000);
      })
      .catch(() => {
        setToast({ show: true, msg: "Submission failed. Try again.", success: false });
      });
  };

  if (!product) return null;

  return (
    <div className="mt-6 p-6 bg-white rounded shadow">
      <h2 className="text-xl font-bold mb-4">Apply for: {product.name}</h2>

      {toast.show && (
        <div className={`mb-4 p-3 rounded ${toast.success ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}>
          {toast.msg}
        </div>
      )}

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input name="applicantName" type="text" placeholder="Full Name" required value={form.applicantName} onChange={handleChange} className="border p-2 rounded" />
        <input name="dob" type="date" placeholder="DOB" required value={form.dob} onChange={handleChange} className="border p-2 rounded" />
        <input name="email" type="email" placeholder="Email" required value={form.email} onChange={handleChange} className="border p-2 rounded" />
        <input name="phoneNumber" type="text" placeholder="Mobile Number" required value={form.phoneNumber} onChange={handleChange} className="border p-2 rounded" />
        <input name="aadhaarNumber" type="text" placeholder="Aadhaar Number" required value={form.aadhaarNumber} onChange={handleChange} className="border p-2 rounded" />
        <input name="panNumber" type="text" placeholder="PAN Number" required value={form.panNumber} onChange={handleChange} className="border p-2 rounded" />
        <input name="monthlyIncome" type="number" placeholder="Monthly Income" required value={form.monthlyIncome} onChange={handleChange} className="border p-2 rounded" />
        <input name="amount" type="number" placeholder="Loan Amount" required value={form.amount} onChange={handleChange} className="border p-2 rounded" />
        <input name="termMonths" type="number" placeholder="Term (in months)" required value={form.termMonths} onChange={handleChange} className="border p-2 rounded" />
        <textarea name="purpose" placeholder="Purpose of Loan" value={form.purpose} onChange={handleChange} className="col-span-2 border p-2 rounded" />

        <label className="col-span-2">
          <input type="checkbox" name="agree" checked={form.agree} onChange={handleChange} className="mr-2" />
          I agree to the terms and conditions.
        </label>

        <div className="col-span-2 flex gap-4 mt-2">
          <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
            Submit Application
          </button>
          <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400">
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}