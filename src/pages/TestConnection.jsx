import React, { useEffect } from "react";
import { pingBackend } from "../api/test";

function TestConnection() {
  useEffect(() => {
    pingBackend()
      .then((data) => console.log("✅ Backend Response:", data))
      .catch((err) => console.error("❌ Connection failed:", err));
  }, []);

  return (
    <div className="p-6 text-center">
      <h1 className="text-2xl font-bold text-gray-700">Backend Connection Test</h1>
      <p className="text-gray-500 mt-2">Check your browser console for the API response.</p>
    </div>
  );
}

export default TestConnection;
