import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import AuthModal from "./AuthModal";
import { useAuth } from "../contexts/AuthContext";
import { toast } from "react-toastify";

export default function Navbar() {
  const { user, signOut } = useAuth();
  const [openAuth, setOpenAuth] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  const handleSignOutClick = async () => {
    try {
      console.debug("[navbar] signOut clicked");
      const res = await signOut();
      console.debug("[navbar] signOut result:", res);

      if (!res || res.ok === false) {
        toast.error(res?.error || "Sign out failed");
        return;
      }

      toast.success(res.message || "Signed out successfully");
      navigate("/");
    } catch (err) {
      console.error("[navbar] signOut error:", err);
      toast.error("Sign out failed");
    }
  };

  return (
    <>
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-3 md:py-4">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="text-2xl">🏋️‍♂️</div>
            <div className="text-blue-600 font-extrabold text-lg md:text-2xl">GymFlow</div>
          </div>

          {/* Desktop nav */}
          <nav className="hidden md:flex  gap-8 items-center text-gray-700 font-medium">
            <a className="hover:text-blue-600" href="#features">Features</a>
            <a className="hover:text-blue-600" href="#pricing">Pricing</a>
            <a className="hover:text-blue-600" href="dashboard">Dashboard</a>
            <a className="hover:text-blue-600" href="#hub">Member Hub</a>
          </nav>

          {/* Right actions (desktop) */}
          <div className="hidden md:flex items-center gap-4">
            {!user ? (
              <>
                <button onClick={() => setOpenAuth(true)} className="text-gray-700 font-medium">Sign In</button>
                <button onClick={() => setOpenAuth(true)} className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-4 py-2 rounded-lg shadow-sm hover:from-blue-600 hover:to-blue-700 transition">
                  Get Started
                </button>
              </>
            ) : (
              <>
                <div className="text-sm text-gray-700 mr-2">Hello, <strong>{user.name}</strong></div>
                <button onClick={handleSignOutClick} className="px-3 py-1 border rounded hover:bg-gray-50 transition">Sign Out</button>
              </>
            )}
          </div>

          {/* Mobile hamburger */}
          <div className="md:hidden">
            <button onClick={() => setMobileOpen((s) => !s)} aria-label="Toggle menu" aria-expanded={mobileOpen} className="p-2 rounded-md border">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={mobileOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <div className={`md:hidden px-4 pb-4 ${mobileOpen ? "block" : "hidden"}`}>
          <div className="space-y-3">
            <a className="block py-2 px-3 rounded-md hover:bg-blue-50" href="#features">Features</a>
            <a className="block py-2 px-3 rounded-md hover:bg-blue-50" href="#pricing">Pricing</a>
            <a className="block py-2 px-3 rounded-md hover:bg-blue-50" href="#dashboard">Dashboard</a>
            <a className="block py-2 px-3 rounded-md hover:bg-blue-50" href="#hub">Member Hub</a>

            <div className="flex gap-3 pt-2">
              {!user ? (
                <>
                  <button onClick={() => { setOpenAuth(true); setMobileOpen(false); }} className="flex-1 py-2 rounded-md border">Sign In</button>
                  <button onClick={() => { setOpenAuth(true); setMobileOpen(false); }} className="flex-1 py-2 rounded-md bg-blue-600 text-white">Get Started</button>
                </>
              ) : (
                <>
                  <div className="flex-1 py-2 rounded-md flex items-center px-3 border bg-white">
                    <span className="text-sm text-gray-700">Hello, <strong>{user.name}</strong></span>
                  </div>
                  <button onClick={() => { handleSignOutClick(); setMobileOpen(false); }} className="flex-1 py-2 rounded-md bg-red-50 text-red-600 border">Sign Out</button>
                </>
              )}
            </div>
          </div>
        </div>
      </header>

      <AuthModal open={openAuth} onClose={() => setOpenAuth(false)} />
    </>
  );
}
