// src/components/Checkins.jsx
import React from "react";

export default function Checkins({ items }) {
  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <h3 className="text-2xl font-bold mb-2">Recent Check-Ins</h3>
      <div className="text-sm text-gray-500 mb-4">Latest member activity</div>

      <div className="space-y-4">
        {items.map((it, i) => (
          <div key={i} className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-400">⇋</div>
              <div>
                <div className="font-medium">{it.name}</div>
                <div className="text-sm text-gray-500">{it.when}</div>
              </div>
            </div>

            <div>
              <span className="px-3 py-1 text-sm rounded-full bg-gray-100 text-gray-700">Checked In</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
