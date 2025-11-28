// src/components/ProtectedRoute.jsx
import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

export default function ProtectedRoute({ children, requireRole }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20 text-gray-500">
        Checking authentication...
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/" replace />;
  }

  if (requireRole && user.role !== requireRole) {
    return (
      <div className="p-8 bg-red-50 border border-red-200 rounded text-center">
        <p className="text-red-700 font-semibold">You don't have permission to access this page.</p>
      </div>
    );
  }

  return children;
}
