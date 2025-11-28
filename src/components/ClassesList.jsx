// src/components/ClassesList.jsx
import React from "react";

export default function ClassesList({ classes }) {
  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <h3 className="text-2xl font-bold mb-2">Upcoming Classes</h3>
      <div className="text-sm text-gray-500 mb-4">Next scheduled sessions</div>

      <ul className="space-y-4">
        {classes.map((c, i) => (
          <li key={i} className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-500">📅</div>
              <div>
                <div className="font-medium">{c.title}</div>
                <div className="text-sm text-gray-500">{c.time}</div>
              </div>
            </div>

            <div className="text-sm text-gray-500 px-3 py-1 border rounded-full">{c.attendance}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}
