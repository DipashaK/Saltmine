// InputArea.jsx
import React from "react";

export default function InputArea({ inputType, setInputType, customInput, setCustomInput }) {
  return (
    <>
      {/* Input type switcher */}
      <div className="flex gap-6 justify-center mb-6">
        {["products", "link", "description"].map((type) => (
          <label key={type} className="flex items-center gap-2">
            <input
              type="radio"
              value={type}
              checked={inputType === type}
              onChange={() => setInputType(type)}
              className="accent-blue-500"
            />
            {type === "products"
              ? "Choose Products"
              : type === "link"
              ? "Enter Product Link"
              : "Enter Description"}
          </label>
        ))}
      </div>

      {(inputType === "link" || inputType === "description") && (
        <div className="mb-6">
          <textarea
            placeholder={inputType === "link" ? "Paste product link here..." : "Describe the product..."}
            value={customInput}
            onChange={(e) => setCustomInput(e.target.value)}
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            rows={4}
          />
        </div>
      )}
    </>
  );
}
