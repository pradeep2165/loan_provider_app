import React, { useEffect, useState } from "react";
import client from "../api/client";

const LoanProducts = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    client.get("/loan-products").then((res) => setProducts(res.data));
  }, []);

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Available Loan Products</h1>
      <div className="grid gap-4">
        {products.map((p) => (
          <div key={p._id} className="border rounded p-4 shadow">
            <div className="font-semibold">{p.name}</div>
            <div>APR: {p.interestRateAnnual}%</div>
            <div>Term: {p.termMonths} months</div>
            <div>
              Range: ₹{p.minAmount} - ₹{p.maxAmount}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LoanProducts;
