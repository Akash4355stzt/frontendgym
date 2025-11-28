// src/components/PricingCard.jsx
import React from "react";

export default function PricingCard({ plan }) {
  const { title, subtitle, price, billing, features, popular } = plan;

  return (
    <div
      className={`relative bg-white rounded-2xl shadow-sm hover:shadow-md transition-all duration-200 border border-gray-100 
      ${popular ? "scale-105 border-blue-300 shadow-lg" : ""}`}
    >
      {/* Popular badge */}
      {popular && (
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
          <span className="px-3 py-1 text-xs font-semibold text-white bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full shadow">
            Most Popular
          </span>
        </div>
      )}

      <div className={`p-8 ${popular ? "pt-12" : ""}`}>
        {/* Header */}
        <h3 className="text-xl font-bold text-gray-900 mb-1">{title}</h3>
        <p className="text-sm text-gray-500 mb-6">{subtitle}</p>

        {/* Price */}
        <div className="flex items-baseline gap-1 mb-5">
          <span className="text-4xl md:text-5xl font-extrabold text-gray-900">${price}</span>
          <span className="text-sm text-gray-500">/{billing}</span>
        </div>

        {/* Features */}
        <ul className="space-y-2 mb-6 text-gray-600">
          {features.map((f, i) => (
            <li key={i} className="flex items-center gap-2">
              <svg
                className="w-4 h-4 text-cyan-500"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M5 13l4 4L19 7"
                />
              </svg>
              <span className="text-sm">{f}</span>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className="pt-2">
          {popular ? (
            <button className="w-full py-3 text-sm font-semibold rounded-lg bg-gradient-to-r from-blue-600 to-cyan-400 text-white shadow hover:opacity-90 transition">
              Get Started
            </button>
          ) : (
            <button className="w-full py-3 text-sm font-semibold rounded-lg border border-gray-200 text-gray-800 hover:shadow-sm transition">
              Get Started
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
