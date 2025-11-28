// src/components/FeatureCard.jsx
import React from "react";

/**
 * Simple icon mapper — update or replace with your own SVGs or images.
 */
const Icon = ({ name }) => {
  const common = "w-6 h-6";
  switch (name) {
    case "users":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17 20h5v-2a4 4 0 00-4-4h-1M9 20H4v-2a4 4 0 014-4h1M12 7a4 4 0 110 8" />
        </svg>
      );
    case "card":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <rect x="2" y="5" width="20" height="14" rx="2" strokeWidth="1.5" />
          <path d="M2 10h20" strokeWidth="1.5" />
        </svg>
      );
    case "calendar":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <rect x="3" y="4" width="18" height="18" rx="2" strokeWidth="1.5" />
          <path d="M16 2v4M8 2v4M3 10h18" strokeWidth="1.5" />
        </svg>
      );
    case "sparkles":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path d="M12 3l1.8 3.9L18 8l-3.9 1.1L12 13 10.1 9.1 6.2 8 9.9 6 12 3z" strokeWidth="1.2" />
        </svg>
      );
    case "analytics":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path d="M3 3v18h18" strokeWidth="1.5" />
          <path d="M7 13v5M12 9v9M17 5v13" strokeWidth="1.5" />
        </svg>
      );
    case "mobile":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <rect x="7" y="2" width="10" height="20" rx="2" strokeWidth="1.5" />
          <path d="M11 18h2" strokeWidth="1.5" />
        </svg>
      );
    case "bolt":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path d="M13 2L3 14h7l-1 8L21 10h-7l-1-8z" strokeWidth="1.2" />
        </svg>
      );
    case "shield":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path d="M12 2l7 4v5c0 5-3.6 9-7 11-3.4-2-7-6-7-11V6l7-4z" strokeWidth="1.2" />
        </svg>
      );
    case "growth":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path d="M3 17l6-6 4 4 8-8" strokeWidth="1.5" />
        </svg>
      );
    default:
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <circle cx="12" cy="12" r="9" strokeWidth="1.5" />
        </svg>
      );
  }
};

export default function FeatureCard({ title, description, icon }) {
  return (
    <article className="bg-white rounded-2xl shadow-sm hover:shadow-md transition p-6 min-h-[180px] flex flex-col">
      <div className="flex items-center gap-4 mb-4">
        <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br from-blue-50 to-cyan-50">
          <Icon name={icon} />
        </div>
        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
      </div>

      <p className="text-sm text-gray-600 mt-2 flex-1">{description}</p>
    </article>
  );
}
