import React, { useState, useEffect } from "react";
import { generateSummary, getHistory } from "../api";
import ProductSelector from "./ProductSelector";
import InputArea from "./InputArea";
import SummaryList from "./SummaryList";

export default function Dashboard() {
  const [summaries, setSummaries] = useState([]);
  const [products, setProducts] = useState([]);
  const [selectedProducts, setSelectedProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [inputType, setInputType] = useState("products"); 
  const [customInput, setCustomInput] = useState("");

  const userId = localStorage.getItem("userId");

  useEffect(() => {
    if (userId) {
      fetchUserProducts();
      fetchUserHistory();
    }
  }, [userId]);

  const fetchUserProducts = async () => {
    try {
      if (!userId) return;
      const res = await fetch(`http://localhost:5000/api/products/user?userId=${userId}`);
      const data = await res.json();
      setProducts(data);
    } catch (err) {
      console.error("Failed to fetch products:", err);
    }
  };

  const fetchUserHistory = async () => {
    try {
      if (!userId) return;
      const res = await getHistory(userId);
      setSummaries(res.data);
    } catch (err) {
      console.error("Failed to fetch history:", err);
    }
  };

  const handleProductSelect = (product) => {
    setSelectedProducts((prev) =>
      prev.includes(product) ? prev.filter((p) => p !== product) : [...prev, product]
    );
  };

  const handleGenerate = async () => {
    if (!userId) return alert("Please log in first");
    if (inputType === "products" && selectedProducts.length === 0)
      return alert("Select at least 1 product");
    if ((inputType === "link" || inputType === "description") && !customInput.trim())
      return alert("Enter a valid input");

    setLoading(true);
    try {
      const body = { userId, inputType };
      if (inputType === "products") body.products = selectedProducts;
      if (inputType === "link" || inputType === "description") body.rawInput = customInput;

      const res = await generateSummary(body);
      setSummaries((prev) => [res.data, ...prev]);
      setSelectedProducts([]);
      setCustomInput("");
      fetchUserProducts();
    } catch (err) {
      console.error(err);
      alert("Failed to generate summary");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-center text-gray-800">
        AI Shopping Companion
      </h1>

      <InputArea
        inputType={inputType}
        setInputType={setInputType}
        customInput={customInput}
        setCustomInput={setCustomInput}
      />

      {inputType === "products" && (
        <ProductSelector
          products={products}
          selectedProducts={selectedProducts}
          handleProductSelect={handleProductSelect}
        />
      )}

      <div className="flex justify-center mb-8">
        <button
          onClick={handleGenerate}
          disabled={loading}
          className="bg-blue-500 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-600 transition disabled:opacity-50"
        >
          {loading ? "Generating..." : "Generate AI Summary"}
        </button>
      </div>

      <SummaryList summaries={summaries} />
    </div>
  );
}
