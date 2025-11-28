// src/components/StatCard.jsx
import React from "react";

export default function StatCard({ title, value, delta, icon }) {
  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="flex items-start justify-between">
        <div>
          <div className="text-sm text-gray-600">{title}</div>
          <div className="text-3xl font-bold mt-2">{value}</div>
          {delta && (
            <div className={`mt-3 text-sm ${delta.startsWith("+") ? "text-green-600" : "text-red-600"}`}>
              {delta}
            </div>
          )}
        </div>
        <div className="text-gray-300 text-2xl">{icon || "💠"}</div>
      </div>
    </div>
  );
}
