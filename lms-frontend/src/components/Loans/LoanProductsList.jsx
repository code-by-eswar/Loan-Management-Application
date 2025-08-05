import React, { useEffect, useState } from "react";
import axios from "axios";
import ApplyLoanForm from "./ApplyLoanForm";

export default function LoanProductsList() {
  const [loanProducts, setLoanProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    axios.get("http://localhost:8080/api/loan-products")
      .then((res) => {
        setLoanProducts(res.data);
      })
      .catch((err) => {
        console.error("Error fetching loan products:", err);
      });
  }, []);

  const handleApplyClick = (product) => {
    setSelectedProduct(product);
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Available Loan Products</h2>
      {loanProducts.length === 0 ? (
        <p>No loan products available.</p>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {loanProducts.map((product) => (
            <div key={product.id} className="border p-4 rounded shadow">
              <h3 className="text-xl font-semibold">{product.name}</h3>
              <p>Interest Rate: {product.interestRate}%</p>
              <p>Max Amount: ₹{product.maxAmount}</p>
              <p>Tenure: {product.maxTenure} months</p>
              <button
                className="mt-2 px-4 py-1 bg-blue-600 text-white rounded hover:bg-blue-700"
                onClick={() => handleApplyClick(product)}
              >
                Apply
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Show form when product is selected */}
      {selectedProduct && (
        <ApplyLoanForm product={selectedProduct} onClose={() => setSelectedProduct(null)} />
      )}
    </div>
  );
}
