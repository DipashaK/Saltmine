// SummaryList.jsx
import React from "react";

export default function SummaryList({ summaries }) {
  if (summaries.length === 0) return <p className="text-gray-600">No summaries yet.</p>;

  return (
    <div className="space-y-6">
      {summaries.map((summary) => (
        <div
          key={summary.id}
          className="p-6 border rounded-xl bg-white shadow-md hover:shadow-lg transition"
        >
          <p className="text-gray-500 text-sm mb-4">
            Generated on: {new Date(summary.createdAt).toLocaleString()}
          </p>

          {summary.products?.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {summary.products.map((p, idx) => (
                <div
                  key={idx}
                  className="p-4 border rounded-lg bg-gray-50 shadow-sm hover:shadow-md transition"
                >
                  <h3 className="font-bold text-lg mb-1">{p.title}</h3>
                  <p className="text-gray-700">Price: {p.price}</p>
                  <p className="text-yellow-600">Rating: {p.rating} ⭐</p>
                  <p className="text-gray-600 mt-2">
                    <strong>Features:</strong> {p.features?.join(", ")}
                  </p>

                  <div className="mt-2">
                    {p.pros?.length > 0 && (
                      <p className="text-green-600">
                        <strong>Pros:</strong> {p.pros.join(", ")}
                      </p>
                    )}
                    {p.cons?.length > 0 && (
                      <p className="text-red-600 mt-1">
                        <strong>Cons:</strong> {p.cons.join(", ")}
                      </p>
                    )}
                  </div>

                  {p.recommendation && (
                    <p className="mt-2 text-blue-700 font-semibold">
                      Recommendation: {p.recommendation}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
