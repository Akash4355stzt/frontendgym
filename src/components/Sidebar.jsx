// frontend/src/components/Sidebar.jsx
import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { toast } from "react-toastify";

export default function Sidebar({ closeSidebar }) {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    try {
      console.debug("[sidebar] signOut clicked");
      const res = await signOut(); // returns { ok: true } or { ok: false, error }

      console.debug("[sidebar] signOut result:", res);

      if (!res || res.ok === false) {
        // show toast error
        const msg = res?.error || "Sign out failed";
        toast.error(msg);
        return;
      }

      // success -> show toast, navigate to home and close sidebar
      toast.success(res.message || "Signed out successfully");
      navigate("/");
      if (typeof closeSidebar === "function") closeSidebar();
    } catch (err) {
      console.error("[sidebar] signOut error:", err);
      toast.error("Sign out error. See console.");
    }
  };

  const safeClose = () => {
    if (typeof closeSidebar === "function") closeSidebar();
  };

  const linkClass = ({ isActive }) =>
    "flex items-center gap-3 px-4 py-3 rounded-md transition-colors " +
    (isActive ? "bg-gray-100 text-gray-900 font-semibold" : "text-gray-600 hover:bg-gray-50");

  return (
    <div className="h-full flex flex-col">
      <div className="px-4 py-4 border-b flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-400 to-cyan-400 flex items-center justify-center text-white shadow">
            ⚡
          </div>
          <div>
            <div className="font-bold text-lg text-gray-800">GymFlow</div>
            <div className="text-xs text-gray-400">Pro</div>
          </div>
        </div>
      </div>

      <nav className="flex-1 overflow-auto px-3 py-6 space-y-4">
        <div className="text-xs text-gray-400 uppercase px-3 mb-2">Main Menu</div>

        <NavLink to="/dashboard" className={linkClass} onClick={safeClose}>
          <span className="w-6 text-center">▦</span>
          <span>Dashboard</span>
        </NavLink>

        <NavLink to="/dashboard/members" className={linkClass} onClick={safeClose}>
          <span className="w-6 text-center">👥</span>
          <span>Members</span>
        </NavLink>

        <NavLink to="/dashboard/subscription" className={linkClass} onClick={safeClose}>
          <span className="w-6 text-center">💳</span>
          <span>Subscription</span>
        </NavLink>

        <NavLink to="/dashboard/plans" className={linkClass} onClick={safeClose}>
          <span className="w-6 text-center">📋</span>
          <span>Plans</span>
        </NavLink>

        <NavLink to="/dashboard/classes" className={linkClass} onClick={safeClose}>
          <span className="w-6 text-center">🏫</span>
          <span>Classes</span>
        </NavLink>

        <NavLink to="/dashboard/checkin" className={linkClass} onClick={safeClose}>
          <span className="w-6 text-center">✅</span>
          <span>Check-In</span>
        </NavLink>

        <div className="mt-6 text-xs text-gray-400 uppercase px-3">Management</div>

        <NavLink to="/dashboard/branding" className={linkClass} onClick={safeClose}>
          <span className="w-6 text-center">🎨</span>
          <span>Branding</span>
        </NavLink>

        <NavLink to="/dashboard/analytics" className={linkClass} onClick={safeClose}>
          <span className="w-6 text-center">📈</span>
          <span>Analytics</span>
        </NavLink>

        <NavLink to="/dashboard/settings" className={linkClass} onClick={safeClose}>
          <span className="w-6 text-center">⚙️</span>
          <span>Settings</span>
        </NavLink>
      </nav>

      <div className="px-4 py-4 border-t">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-sm font-medium text-gray-700">
            {user && user.name ? user.name.charAt(0).toUpperCase() : "U"}
          </div>
          <div className="flex-1">
            <div className="text-sm font-medium truncate">{(user && user.email) || "guest@example.com"}</div>
            <div className="text-xs text-gray-500">{(user && user.role) || "Member"}</div>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-2">
          <button
            onClick={handleSignOut}
            className="w-full px-3 py-2 rounded-md border text-sm text-gray-700 hover:bg-gray-50 transition"
          >
            Sign Out
          </button>
        </div>
      </div>
    </div>
  );
}
