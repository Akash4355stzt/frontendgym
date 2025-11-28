// src/components/TestimonialCard.jsx
import React from "react";

/**
 * Small helper to render stars
 */
function Stars({ count = 5 }) {
  return (
    <div className="flex items-center gap-1 mb-3" aria-hidden>
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} className="w-5 h-5 text-yellow-400" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M12 .587l3.668 7.431 8.2 1.192-5.934 5.787 1.402 8.168L12 18.897l-7.336 3.868 1.402-8.168L.132 9.21l8.2-1.192L12 .587z" />
        </svg>
      ))}
    </div>
  );
}

/**
 * Avatar: initials inside a colored, rounded square (looks like your screenshot)
 */
function Avatar({ name, gradient }) {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div
      className={`flex items-center justify-center w-12 h-12 rounded-xl text-white font-semibold ${gradient}`}
      aria-hidden
    >
      {initials}
    </div>
  );
}

export default function TestimonialCard({ t }) {
  return (
    <article className="bg-white rounded-2xl p-6 shadow-sm">
      <Stars count={t.rating} />

      <blockquote className="text-gray-700 italic mb-5">&ldquo;{t.quote}&rdquo;</blockquote>

      <div className="flex items-center gap-3">
        <Avatar name={t.name} gradient={`bg-gradient-to-br ${t.avatarColor}`} />
        <div>
          <div className="text-sm font-semibold text-gray-900">{t.name}</div>
          <div className="text-xs text-gray-500">{t.role}</div>
        </div>
      </div>
    </article>
  );
}
