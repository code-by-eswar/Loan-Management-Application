import React, { useEffect, useState } from "react";
import axios from "axios";
import { Pencil } from "lucide-react";

import { Trash2 } from "lucide-react";

const AdminLoanManager = () => {
  const [loanProducts, setLoanProducts] = useState([]);
  const [form, setForm] = useState({
    name: "",
    interestRate: "",
    tenureMonths: "",
    minAmount: "",
    maxAmount: "",
  });
  const [editingId, setEditingId] = useState(null);
  const token = localStorage.getItem("token");

  // Delete loan product handler
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this loan product?")) return;
    try {
      await axios.delete(`http://localhost:8080/api/admin/loan-products/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchLoanProducts();
    } catch (err) {
      console.error("Error deleting loan product:", err);
    }
  };

  const fetchLoanProducts = async () => {
    try {
      const res = await axios.get("http://localhost:8080/api/admin/loan-products", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setLoanProducts(res.data);
    } catch (err) {
      console.error("Failed to fetch loan products:", err);
    }
  };

  useEffect(() => {
    fetchLoanProducts();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const url = editingId
        ? `http://localhost:8080/api/admin/loan-products/${editingId}`
        : `http://localhost:8080/api/admin/loan-products`;

      const method = editingId ? "put" : "post";

      await axios[method](url, form, {
        headers: { Authorization: `Bearer ${token}` },
      });

      fetchLoanProducts();
      setForm({ name: "", interestRate: "", tenureMonths: "", minAmount: "", maxAmount: "" });
      setEditingId(null);
    } catch (err) {
      console.error("Error saving loan product:", err);
    }
  };

  const handleEdit = (product) => {
    setEditingId(product.id);
    setForm({
      name: product.name,
      interestRate: product.interestRate,
      tenureMonths: product.tenureMonths,
      minAmount: product.minAmount,
      maxAmount: product.maxAmount,
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 p-8 animate-fade-in">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-purple-500 to-pink-500 mb-10 text-center animate-slide-down">
           Manage Loans 
        </h1>

        {/* Form */}
        <div className="bg-white rounded-3xl shadow-2xl p-10 mb-14 transition-all duration-500 hover:scale-[1.01] hover:shadow-purple-300/40 animate-fade-in-up">
          <h2 className="text-2xl font-bold mb-8 text-blue-800 animate-fade-in">
            {editingId ? "✏️ Edit Loan Product" : "➕ Add New Loan Product"}
          </h2>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {[
              { placeholder: "Loan Name", name: "name", type: "text" },
              { placeholder: "Interest Rate (%)", name: "interestRate", type: "number" },
              { placeholder: "Tenure (Months)", name: "tenureMonths", type: "number" },
              { placeholder: "Min Amount", name: "minAmount", type: "number" },
              { placeholder: "Max Amount", name: "maxAmount", type: "number" },
            ].map((field, idx) => (
              <input
                key={field.name}
                type={field.type}
                placeholder={field.placeholder}
                value={form[field.name]}
                onChange={(e) => setForm({ ...form, [field.name]: e.target.value })}
                required
                className="p-4 rounded-xl border-2 border-blue-200 focus:ring-4 focus:ring-blue-300/40 transition-all duration-300 text-lg shadow-md animate-fade-in-up"
                style={{ animationDelay: `${idx * 60}ms` }}
              />
            ))}
            <button
              type="submit"
              className="col-span-1 md:col-span-3 py-4 bg-gradient-to-r from-blue-500 to-purple-500 text-white font-bold rounded-xl hover:scale-105 hover:shadow-lg transition-all duration-300 animate-fade-in-up"
              style={{ animationDelay: `300ms` }}
            >
              {editingId ? "✅ Update Product" : "➕ Add Product"}
            </button>
          </form>
        </div>

        {/* Product Table */}
        <div className="bg-white rounded-3xl shadow-2xl p-10 transition-all hover:shadow-purple-300/40 animate-fade-in-up">
          <h2 className="text-2xl font-bold mb-6 text-blue-800 animate-fade-in">📦 Loan Products</h2>
          <div className="overflow-x-auto rounded-xl border-2 border-blue-100 shadow-lg animate-fade-in-up">
            <table className="w-full border rounded-xl text-base divide-y divide-blue-100">
              <thead className="bg-gradient-to-r from-blue-100 to-purple-100 text-blue-900 uppercase text-base font-bold animate-fade-in">
                <tr>
                  {["Name", "Rate (%)", "Tenure", "Min ₹", "Max ₹", "Action"].map((header) => (
                    <th key={header} className="p-4 border text-left">{header}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {loanProducts.length > 0 ? (
                  loanProducts.map((p, idx) => (
                    <tr
                      key={p.id}
                      className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 transition-all duration-300 group animate-fade-in-up"
                      style={{ animationDelay: `${idx * 40}ms` }}
                    >
                      <td className="p-4 border font-semibold transition-colors duration-200 group-hover:text-blue-700">{p.name}</td>
                      <td className="p-4 border">{p.interestRate}</td>
                      <td className="p-4 border">{p.tenureMonths}</td>
                      <td className="p-4 border">₹{p.minAmount}</td>
                      <td className="p-4 border">₹{p.maxAmount}</td>
                      <td className="p-4 border">
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleEdit(p)}
                            className="flex items-center gap-2 bg-yellow-400 hover:bg-yellow-500 text-white px-4 py-2 rounded-lg font-semibold shadow transition-all duration-200 hover:scale-105 animate-fade-in"
                          >
                            <Pencil size={16} /> Edit
                          </button>
                          <button
                            onClick={() => handleDelete(p.id)}
                            className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-semibold shadow transition-all duration-200 hover:scale-105 animate-fade-in"
                          >
                            <Trash2 size={16} /> Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="text-center py-12 text-blue-400 animate-fade-in">
                      🚫 No loan products available.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
// Tailwind custom animations (add to your global CSS if not present):
// .animate-fade-in { @apply opacity-0 animate-[fade-in_0.7s_ease-in-out_forwards]; }
// .animate-fade-in-up { @apply opacity-0 animate-[fade-in-up_0.7s_ease-in-out_forwards]; }
// .animate-slide-down { @apply opacity-0 animate-[slide-down_0.7s_ease-in-out_forwards]; }
// @keyframes fade-in { to { opacity: 1; } }
// @keyframes fade-in-up { to { opacity: 1; transform: translateY(0); } }
// @keyframes slide-down { to { opacity: 1; transform: translateY(0); } }
  );
};

export default AdminLoanManager;
