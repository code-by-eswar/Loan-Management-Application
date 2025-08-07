import axios from "axios";
import { useEffect, useState } from "react";
/* apply loan component for users to apply for loans */
const ApplyLoan = () => {
  const [products, setProducts] = useState([]);
  const [message, setMessage] = useState("");
  const [loanDetails, setLoanDetails] = useState({
    productId: "",
    amount: "",
    termMonths: "",
    purpose: "",
    applicantName: "",
    phoneNumber: "",
    aadhaarNumber: "",
    panNumber: "",
    monthlyIncome: "",
  });

  useEffect(() => {
    const token = localStorage.getItem("token");
    axios
      .get("http://localhost:8080/api/admin/loan-products/all", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => {
        setProducts(res.data);
      })
      .catch((err) => {
        console.error("Error fetching loan products:", err);
      });
  }, []);

  const handleChange = (e) => {
    setLoanDetails({ ...loanDetails, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");

    axios
      .post("http://localhost:8080/api/user/loan/apply", loanDetails, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then(() => {
        setMessage("Loan application submitted successfully.");
        setLoanDetails({
          productId: "",
          amount: "",
          termMonths: "",
          purpose: "",
          applicantName: "",
          phoneNumber: "",
          aadhaarNumber: "",
          panNumber: "",
          monthlyIncome: "",
        });
      })
      .catch((err) => {
        console.error(err);
        setMessage("Failed to apply for loan.");
      });
  };

  return (
    <div className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-xl shadow-md max-w-3xl mx-auto mt-10 transition-all duration-300 ease-in-out transform hover:shadow-2xl hover:-translate-y-2 hover:scale-[1.01]">
      <h2 className="text-3xl font-bold mb-6 text-blue-900 text-center">
          Apply for a Loan
      </h2>

      {message && (
        <div
          className={`mb-6 px-4 py-3 rounded-lg text-center font-medium transition duration-300 ${
            message.includes("success")
              ? "bg-green-100 text-green-700 border border-green-300"
              : "bg-red-100 text-red-700 border border-red-300"
          }`}
        >
          {message}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-gray-700 mb-1 font-semibold">
            Loan Product:
          </label>
          <select
            name="productId"
            value={loanDetails.productId}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
          >
            <option value="">-- Select Product --</option>
            {products.map((product) => (
              <option key={product.id} value={product.id}>
                {product.name} ({product.interestRate}%)
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-gray-700 mb-1 font-semibold">
              Loan Amount:
            </label>
            <input
              type="number"
              name="amount"
              value={loanDetails.amount}
              onChange={handleChange}
              required
              min="1000"
              className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-1 font-semibold">
              Term (months):
            </label>
            <input
              type="number"
              name="termMonths"
              value={loanDetails.termMonths}
              onChange={handleChange}
              required
              min="1"
              className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            />
          </div>
        </div>

        <div>
          <label className="block text-gray-700 mb-1 font-semibold">
            Purpose:
          </label>
          <textarea
            name="purpose"
            value={loanDetails.purpose}
            onChange={handleChange}
            required
            rows="3"
            className="w-full border border-gray-300 rounded-md px-4 py-2 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
          ></textarea>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-gray-700 mb-1 font-semibold">
              Applicant Name:
            </label>
            <input
              type="text"
              name="applicantName"
              value={loanDetails.applicantName}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-1 font-semibold">
              Phone Number:
            </label>
            <input
              type="text"
              name="phoneNumber"
              value={loanDetails.phoneNumber}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-gray-700 mb-1 font-semibold">
              Aadhaar Number:
            </label>
            <input
              type="text"
              name="aadhaarNumber"
              value={loanDetails.aadhaarNumber}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-1 font-semibold">
              PAN Number:
            </label>
            <input
              type="text"
              name="panNumber"
              value={loanDetails.panNumber}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            />
          </div>
        </div>

        <div>
          <label className="block text-gray-700 mb-1 font-semibold">
            Monthly Income:
          </label>
          <input
            type="number"
            name="monthlyIncome"
            value={loanDetails.monthlyIncome}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
          />
        </div>

        <div className="text-center">
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-lg shadow-md hover:shadow-xl transition duration-300"
          >
            Submit Application 
          </button>
        </div>
      </form>
    </div>
  );
};

export default ApplyLoan;