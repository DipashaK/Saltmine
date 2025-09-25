// ProductSelector.jsx
import React from "react";

export default function ProductSelector({ products, selectedProducts, handleProductSelect }) {
  return (
    <div className="mb-8">
      <h2 className="text-xl font-semibold mb-4 text-gray-800">Select Products</h2>

      {products.length === 0 ? (
        <p className="text-gray-500">No products yet. Add via link or manual input.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {products.map((product) => {
            const isSelected = selectedProducts.includes(product);
            return (
              <div
                key={product._id}
                onClick={() => handleProductSelect(product)}
                className={`p-5 border rounded-xl cursor-pointer transition-transform transform 
                  hover:scale-105 hover:shadow-md 
                  ${isSelected ? "border-blue-500 bg-blue-50 shadow-lg" : "border-gray-300"}`}
              >
                <h3 className="font-bold text-lg mb-1 text-gray-900">{product.title}</h3>
                <p className="text-gray-700 mb-1">Price: {product.price}</p>
                <p className="text-yellow-600 mb-2">Rating: {product.rating} ⭐</p>

                {product.features?.length > 0 && (
                  <ul className="list-disc list-inside text-gray-600 mb-2">
                    {product.features.map((f, i) => <li key={i}>{f}</li>)}
                  </ul>
                )}

                <p className="text-sm text-gray-500">
                  {isSelected ? "Selected" : "Click to select"}
                </p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
