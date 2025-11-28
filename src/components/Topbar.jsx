// src/components/Topbar.jsx
import React from "react";

export default function Topbar({ onToggle, sidebarOpen, onOpen }) {
  // defensive: if not provided, make a no-op
  const handleToggle = () => {
    if (typeof onToggle === "function") onToggle();
    // debug helper - remove after verifying behavior
    // console.log("Topbar: toggled sidebar ->", !sidebarOpen);
  };

  return (
    <header className="h-14 flex items-center px-4 border-b bg-white">
      {/* left: hamburger / close */}
      <div className="flex items-center gap-3">
        <button
          onClick={handleToggle}
          aria-label="Toggle sidebar"
          className="w-10 h-10 rounded-md flex items-center justify-center text-gray-700 hover:bg-gray-100"
        >
          {/* show an X when open, hamburger when closed */}
          {sidebarOpen ? (
            <span className="text-xl select-none">✕</span>
          ) : (
            <span className="text-3xl select-none">≡</span>
          )}
        </button>
      </div>

      {/* center spacer */}
      <div className="flex-1" />

      {/* right icons (example) */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => {
            /* optionally open sidebar on small screens */
            if (typeof onOpen === "function") onOpen();
          }}
          className="hidden md:inline-flex items-center px-3 py-1 rounded-full border text-sm text-gray-600 hover:bg-gray-50"
        >
          Preview
        </button>

        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-cyan-400" />
      </div>
    </header>
  );
}
