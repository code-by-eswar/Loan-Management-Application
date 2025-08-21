import axios from "axios";
import { useEffect, useState } from "react";

/* Apply loan component for users to apply for loans */
const ApplyLoan = () => {
  const [products, setProducts] = useState([]);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState({});
  const [termLimit, setTermLimit] = useState(null);
  const [amountLimit, setAmountLimit] = useState({ min: null, max: null });
  const [amountLimits, setAmountLimits] = useState({ min: null, max: null });
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [checkboxError, setCheckboxError] = useState("");
 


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
    const { name, value } = e.target;
    setLoanDetails({ ...loanDetails, [name]: value });

    // If user selects a product, set term limit from backend data
  if (name === "productId") {
  const selectedProduct = products.find(p => p.id === parseInt(value));
  if (selectedProduct) {
    setTermLimit(selectedProduct.tenureMonths);
    setAmountLimit({ min: selectedProduct.minAmount, max: selectedProduct.maxAmount });
  } else {
    setTermLimit(null);
    setAmountLimit({ min: null, max: null });
  }
}

    // Real-time validation for Aadhaar, PAN, and Phone Number
    let fieldError = "";

    if (name === "aadhaarNumber" && !/^\d{12}$/.test(value)) {
      fieldError = "Aadhaar must be exactly 12 digits.";
    }

    if (name === "panNumber" && !/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(value)) {
      fieldError =
        "PAN must be 10 characters: 5 letters, 4 digits, 1 letter (e.g. ABCDE1234F).";
    }

    if (name === "phoneNumber" && !/^\d{10}$/.test(value)) {
      fieldError = "Phone number must be exactly 10 digits.";
    }
    // Amount validation based on backend min and max
 if (name === "amount") {
    if (amountLimit.min && Number(value) < amountLimit.min) {
      fieldError = `Amount cannot be less than ${amountLimit.min}.`;
    } else if (amountLimit.max && Number(value) > amountLimit.max) {
      fieldError = `Amount cannot exceed ${amountLimit.max}.`;
    }
  }

  // Term real-time validation
  if (name === "termMonths" && termLimit && Number(value) > termLimit) {
    fieldError = `Term cannot exceed ${termLimit} months.`;
  }


    setErrors((prevErrors) => ({
      ...prevErrors,
      [name]: fieldError,
    }));
  };

  const validate = () => {
    const newErrors = {};

    // Aadhaar validation
    if (!/^\d{12}$/.test(loanDetails.aadhaarNumber)) {
      newErrors.aadhaarNumber = "Aadhaar must be exactly 12 digits.";
    }

    // PAN validation
    if (!/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(loanDetails.panNumber)) {
      newErrors.panNumber =
        "PAN must be 10 characters: 5 letters, 4 digits, 1 letter (e.g. ABCDE1234F).";
    }

    // Monthly income validation
    if (!loanDetails.monthlyIncome || Number(loanDetails.monthlyIncome) < 20000) {
      newErrors.monthlyIncome = "Monthly income must be at least 20,000.";
    }

    // Term months validation based on backend term limit
    if (!loanDetails.termMonths || Number(loanDetails.termMonths) <= 0) {
      newErrors.termMonths = "Term must be greater than 0.";
    } else if (termLimit && Number(loanDetails.termMonths) > termLimit) {
      newErrors.termMonths = `Term cannot exceed ${termLimit} months for this loan product.`;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
if (!acceptedTerms) {
  setCheckboxError("You must accept the declaration before submitting");
  return;
}else {
  setCheckboxError("");
}
    if (!validate()) {
      setMessage("");
      return;
    }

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
        setErrors({});
        setTermLimit(null);
        setAcceptedTerms(false);
      setCheckboxError("");
      })
      .catch((err) => {
        console.error(err);
        setMessage("Failed to apply for loan.");
      });
  };

  return (
    <div className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-xl shadow-md max-w-3xl mx-auto mt-10">
      <h2 className="text-3xl font-bold mb-6 text-blue-900 text-center">
        Apply for a Loan
      </h2>

      {message && (
        <div
          className={`mb-6 px-4 py-3 rounded-lg text-center font-medium ${
            message.includes("success")
              ? "bg-green-100 text-green-700 border border-green-300"
              : "bg-red-100 text-red-700 border border-red-300"
          }`}
        >
          {message}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Loan Product */}
        <div>
          <label className="block text-gray-700 mb-1 font-semibold">
            Loan Product:
          </label>
          <select
            name="productId"
            value={loanDetails.productId}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">-- Select Product --</option>
            {products.map((product) => (
              <option key={product.id} value={product.id}>
                {product.name} ({product.interestRate}%) - Max {product.tenureMonths} months
              </option>
            ))}
          </select>
        </div>

        {/* Amount & Term */}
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
  min={amountLimit.min || 1000}
  max={amountLimit.max || undefined}
  className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
/>
{errors.amount && <div className="text-red-600 text-xs mt-1">{errors.amount}</div>}
{amountLimit.min && amountLimit.max && (
  <p className="text-xs text-gray-500">Allowed range: {amountLimit.min} - {amountLimit.max}</p>
)}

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
              max={termLimit || undefined}
              className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {errors.termMonths && (
              <div className="text-red-600 text-xs mt-1">{errors.termMonths}</div>
            )}
            {termLimit && (
              <p className="text-xs text-gray-500">Max allowed term: {termLimit} months</p>
            )}
          </div>
        </div>

        {/* Purpose */}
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
            className="w-full border border-gray-300 rounded-md px-4 py-2 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
          ></textarea>
        </div>

        {/* Applicant Name & Phone */}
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
              className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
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
              className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {errors.phoneNumber && (
              <div className="text-red-600 text-xs mt-1">{errors.phoneNumber}</div>
            )}
          </div>
        </div>

        {/* Aadhaar & PAN */}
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
              className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {errors.aadhaarNumber && (
              <div className="text-red-600 text-xs mt-1">{errors.aadhaarNumber}</div>
            )}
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
              className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {errors.panNumber && (
              <div className="text-red-600 text-xs mt-1">{errors.panNumber}</div>
            )}
          </div>
        </div>

        {/* Monthly Income */}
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
            min="1"
            className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.monthlyIncome && (
            <div className="text-red-600 text-xs mt-1">{errors.monthlyIncome}</div>
          )}
        </div>

        {/* Declaration */}
          <div className="bg-gray-50 border p-3 rounded-md text-sm text-gray-700">
            <p>
              I hereby declare that all the information provided in this application is true and correct to
              the best of my knowledge. I understand that any false information may lead to rejection of
              my loan application or legal action by the bank.
            </p>
          </div>
          {/* Checkbox */}
<div className="mt-3">
  <label className="flex items-center gap-2">
    <input
      type="checkbox"
      checked={acceptedTerms}
      onChange={(e) => {
        setAcceptedTerms(e.target.checked);
        if (e.target.checked) setCheckboxError(""); // clear instantly
      }}
    />
    <span>I hereby declare that the above information is correct</span>
  </label>
 
  {/* Validation message right below checkbox */}
  {checkboxError && (
    <div className="text-red-600 text-xs mt-1">{checkboxError}</div>
  )}
</div>

        {/* Submit */}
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