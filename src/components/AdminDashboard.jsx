// src/components/AdminDashboard.jsx
import React from "react";

export default function AdminDashboard() {
  return (
    <section className="p-6 bg-gray-50 rounded-lg shadow-sm">
      <h3 className="text-2xl font-bold mb-2">Admin Dashboard (Demo)</h3>
      <p className="text-gray-600">This area is protected and visible only to users with role "admin".</p>
    </section>
  );
}
