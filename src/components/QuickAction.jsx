// frontend/src/components/QuickAction.jsx
import React from "react";
import { NavLink } from "react-router-dom";

/**
 * QuickAction
 * - If `to` is provided, renders a NavLink (client-side navigation)
 * - Otherwise renders a button using onClick
 *
 * Props:
 *  - title: string
 *  - icon: string (emoji or icon)
 *  - onClick: function (optional)
 *  - to: string (optional)
 *  - className: string additional classes
 */
export default function QuickAction({ title, icon, onClick, to, className = "" }) {
  const baseClasses =
    "bg-white rounded-lg p-6 shadow-sm flex items-center gap-4 hover:shadow-md transition cursor-pointer " +
    className;

  const content = (
    <>
      <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-blue-400 to-cyan-400 flex items-center justify-center text-white text-2xl">
        {icon}
      </div>

      <div className="text-left">
        <div className="font-semibold">{title}</div>
      </div>
    </>
  );

  // If `to` given → use NavLink
  if (typeof to === "string" && to.length > 0) {
    return (
      <NavLink
        to={to}
        onClick={onClick}
        className={({ isActive }) =>
          baseClasses + (isActive ? " ring-1 ring-blue-300" : "")
        }
        end
      >
        {content}
      </NavLink>
    );
  }

  // fallback: normal button
  return (
    <button onClick={onClick} className={baseClasses} type="button">
      {content}
    </button>
  );
}
