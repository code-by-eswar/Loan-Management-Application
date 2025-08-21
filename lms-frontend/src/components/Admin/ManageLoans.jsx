import React, { useEffect, useState } from "react";
import axios from "axios";
import { Pencil, Trash2 } from "lucide-react";
import { FiDownload, FiSearch } from "react-icons/fi";

const AdminLoanManager = () => {
  const [loanProducts, setLoanProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [form, setForm] = useState({
    name: "",
    interestRate: "",
    tenureMonths: "",
    minAmount: "",
    maxAmount: "",
  });
  const [errors, setErrors] = useState({});
  const [editingId, setEditingId] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [deleteError, setDeleteError] = useState("");
  const token = localStorage.getItem("token");

  const validateField = (name, value) => {
    let error = "";

    if (name === "interestRate") {
      const rate = Number(value);
      if (isNaN(rate) || rate <= 0) error = "Interest rate must be positive";
      else if (rate > 16) error = "Interest rate cannot exceed 16%";
    }

    if (name === "tenureMonths") {
      const tenure = Number(value);
      if (isNaN(tenure) || tenure <= 0) error = "Tenure must be positive";
      else if (tenure > 240) error = "Tenure cannot exceed 240 months (20 years)";
    }

    if (name === "minAmount") {
      const min = Number(value);
      if (isNaN(min) || min < 0) error = "Minimum amount cannot be negative";
      if (form.maxAmount && min > Number(form.maxAmount))
        error = "Minimum cannot exceed Maximum";
    }

    if (name === "maxAmount") {
      const max = Number(value);
      if (isNaN(max) || max < 0) error = "Maximum amount cannot be negative";
      if (form.minAmount && max < Number(form.minAmount))
        error = "Maximum must be greater than Minimum";
    }

    setErrors((prev) => ({ ...prev, [name]: error }));
  };

  const handleChange = (name, value) => {
    let cleanedValue = value;
    if (["interestRate", "tenureMonths", "minAmount", "maxAmount"].includes(name)) {
      cleanedValue = value.replace(/[^0-9.]/g, "");
    }
    setForm({ ...form, [name]: cleanedValue });
    validateField(name, cleanedValue);
  };

  const fetchLoanProducts = async () => {
    try {
      const res = await axios.get("http://localhost:8080/api/admin/loan-products/all", {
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
    Object.keys(form).forEach((field) => validateField(field, form[field]));
    if (Object.values(errors).some((err) => err)) return;

    try {
      const payload = {
        ...form,
        interestRate: Number(form.interestRate),
        tenureMonths: Number(form.tenureMonths),
        minAmount: Number(form.minAmount),
        maxAmount: Number(form.maxAmount),
      };

      const url = editingId
        ? `http://localhost:8080/api/admin/loan-products/${editingId}`
        : `http://localhost:8080/api/admin/loan-products`;

      const method = editingId ? "put" : "post";

      await axios[method](url, payload, {
        headers: { Authorization: `Bearer ${token}` },
      });

      fetchLoanProducts();
      setForm({ name: "", interestRate: "", tenureMonths: "", minAmount: "", maxAmount: "" });
      setErrors({});
      setEditingId(null);
    } catch (err) {
      console.error("Error saving loan product:", err);
    }
  };

  const handleEdit = (product) => {
    setEditingId(product.id);
    setForm({
      name: product.name,
      interestRate: product.interestRate.toString(),
      tenureMonths: product.tenureMonths.toString(),
      minAmount: product.minAmount.toString(),
      maxAmount: product.maxAmount.toString(),
    });
    setErrors({});
  };

  const handleDelete = (id) => {
    setDeleteId(id);
    setDeleteError("");
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    if (!deleteId) return;
    try {
      await axios.delete(`http://localhost:8080/api/admin/loan-products/${deleteId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchLoanProducts();
      setShowDeleteModal(false);
      setDeleteId(null);
      setDeleteError("");
    } catch (err) {
      const backendMsg = err?.response?.data || err?.message || "";
      if (
        backendMsg.toString().includes("foreign key constraint fails") ||
        backendMsg.toString().includes("Error Code: 1451")
      ) {
        setDeleteError("Cannot delete this loan product because it is being used by other records.");
      } else {
        setDeleteError("Error deleting loan product. Cannot delete this loan product because it is being used by other records.");
      }
    }
  };

  const filteredProducts = loanProducts.filter((p) =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      {/* Form */}
      <div className="bg-white rounded shadow p-4 mb-6">
        <h2 className="text-lg font-bold mb-4 text-blue-800">
          {editingId ? "Edit Loan Product" : "Add New Loan Product"}
        </h2>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {[
            { placeholder: "Loan Name", name: "name", type: "text" },
            { placeholder: "Interest Rate (%)", name: "interestRate" },
            { placeholder: "Tenure (Months)", name: "tenureMonths" },
            { placeholder: "Min Amount", name: "minAmount" },
            { placeholder: "Max Amount", name: "maxAmount" },
          ].map((field) => (
            <div key={field.name}>
              <input
                type={field.type || "text"}
                placeholder={field.placeholder}
                value={form[field.name]}
                onChange={(e) => handleChange(field.name, e.target.value)}
                required
                className="p-2 rounded border text-sm w-full"
              />
              {errors[field.name] && (
                <p className="text-red-500 text-xs mt-1">{errors[field.name]}</p>
              )}
            </div>
          ))}
          <button
            type="submit"
            className="col-span-1 md:col-span-3 py-2 bg-blue-600 text-white font-bold rounded hover:bg-blue-700 text-sm"
          >
            {editingId ? "Update Product" : "Add Product"}
          </button>
        </form>
      </div>

      {/* Search */}
      <div className="flex items-center bg-white rounded shadow px-2 py-1 w-full md:w-1/4">
                <FiSearch className="text-blue-500 mr-2" />
                <input
                  type="text"
                  placeholder="Filter by Name "
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                  className="outline-none w-full bg-transparent text-xs"
                />
              </div>

      {/* Product Table */}
      <div className="bg-white rounded shadow p-4">
        <h2 className="text-lg font-bold mb-4 text-blue-800">Loan Products</h2>
        <div className="overflow-x-auto rounded border">
          <table className="min-w-full text-xs">
            <thead className="bg-blue-100 text-blue-800">
              <tr>
                {["Name", "Rate (%)", "Tenure", "Min ₹", "Max ₹", "Action"].map((header) => (
                  <th key={header} className="p-2 border text-left">{header}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filteredProducts.length > 0 ? (
                filteredProducts.map((p) => (
                  <tr key={p.id} className="hover:bg-gray-50">
                    <td className="p-2 border font-semibold">{p.name}</td>
                    <td className="p-2 border">{p.interestRate}</td>
                    <td className="p-2 border">{p.tenureMonths}</td>
                    <td className="p-2 border">₹{p.minAmount}</td>
                    <td className="p-2 border">₹{p.maxAmount}</td>
                    <td className="p-2 border">
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleEdit(p)}
                          className="flex items-center gap-1 bg-yellow-400 hover:bg-yellow-500 text-white px-2 py-1 rounded font-semibold text-xs"
                        >
                          <Pencil size={14} /> Edit
                        </button>
                        <button
                          onClick={() => handleDelete(p.id)}
                          className="flex items-center gap-1 bg-red-500 hover:bg-red-600 text-white px-2 py-1 rounded font-semibold text-xs"
                        >
                          <Trash2 size={14} /> Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="text-center py-6 text-gray-400">
                    No loan products found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
          <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-sm animate-fade-in">
            <h3 className="text-lg font-bold mb-2 text-red-600">Confirm Deletion</h3>
            <p className="mb-4 text-gray-700">Are you sure you want to delete this loan product? This action cannot be undone.</p>
            {deleteError && (
              <div className="mb-3 p-2 bg-red-100 text-red-700 rounded text-sm font-semibold border border-red-300">
                {deleteError}
              </div>
            )}
            <div className="flex justify-end gap-2">
              <button
                onClick={() => { setShowDeleteModal(false); setDeleteId(null); setDeleteError(""); }}
                className="px-4 py-2 rounded bg-gray-200 text-gray-700 hover:bg-gray-300 font-semibold"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="px-4 py-2 rounded bg-red-500 text-white hover:bg-red-600 font-semibold"
                disabled={!!deleteError}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AdminLoanManager;
