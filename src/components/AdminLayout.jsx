// src/components/AdminLayout.jsx
import React, { useState, useEffect, useRef } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

export default function AdminLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const sidebarRef = useRef(null);

  const toggleSidebar = () => setSidebarOpen((s) => !s);

  // Close: move focus out of the sidebar first (if focus is inside), then hide
  const closeSidebar = () => {
    try {
      const active = document.activeElement;
      if (sidebarRef.current && active && sidebarRef.current.contains(active)) {
        // Try to find a toggle button that controls the sidebar (recommended)
        const toggle = document.querySelector('[aria-controls="sidebar"]');
        if (toggle && typeof toggle.focus === "function") {
          toggle.focus();
        } else {
          // Fallback: blur the currently focused element
          active.blur?.();
        }
      }
    } catch (e) {
      // defensive: do nothing if DOM lookups fail
      /* no-op */
    }

    // Finally, close the sidebar
    setSidebarOpen(false);
  };

  // Open: show sidebar and focus first focusable element inside it
  const openSidebar = () => {
    setSidebarOpen(true);
  };

  // Listen to custom events (existing behavior)
  useEffect(() => {
    const handleClose = () => setSidebarOpen(false);
    const handleOpen = () => setSidebarOpen(true);
    window.addEventListener("closeSidebar", handleClose);
    window.addEventListener("openSidebar", handleOpen);
    return () => {
      window.removeEventListener("closeSidebar", handleClose);
      window.removeEventListener("openSidebar", handleOpen);
    };
  }, []);

  // When the sidebar becomes open, move focus into it (first focusable)
  useEffect(() => {
    if (sidebarOpen) {
      // Wait for the DOM to update/render
      requestAnimationFrame(() => {
        try {
          const first =
            sidebarRef.current?.querySelector(
              'a, button, input, select, textarea, [tabindex]:not([tabindex="-1"])'
            );
          if (first && typeof first.focus === "function") {
            first.focus();
          }
        } catch (e) {
          /* no-op */
        }
      });
    }
  }, [sidebarOpen]);

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar (fixed) */}
      <aside
        id="sidebar"
        ref={sidebarRef}
        className={
          // Keep all variants (mobile and md) present so Tailwind emits CSS.
          // We toggle which ones take effect by switching the translate class based on sidebarOpen.
          `fixed inset-y-0 left-0 z-40 w-[280px] bg-white border-r shadow-sm transform transition-transform duration-300 ease-in-out
           ${sidebarOpen ? "translate-x-0 md:translate-x-0" : "-translate-x-full md:-translate-x-full"}`
        }
        // hide from AT when closed (but we ensure focus isn't inside when we set this)
        aria-hidden={!sidebarOpen}
      >
        <Sidebar closeSidebar={closeSidebar} />
      </aside>

      {/* Mobile overlay */}
      {sidebarOpen && (
        <button
          onClick={closeSidebar}
          aria-label="Close sidebar"
          className="fixed inset-0 z-30 md:hidden bg-black/30"
        />
      )}

      {/* Main content — use static md:ml so Tailwind generates it */}
      <div
        className={`flex-1 flex flex-col min-h-screen transition-all duration-300 ease-in-out
          ${sidebarOpen ? "md:ml-[280px]" : "md:ml-0"}`}
      >
        {/* Topbar receives the toggle callback */}
        <Topbar onToggle={toggleSidebar} sidebarOpen={sidebarOpen} onOpen={openSidebar} />

        <main className="flex-1 overflow-auto bg-gray-50">
          {children || <Outlet />}
        </main>
      </div>
    </div>
  );
}
