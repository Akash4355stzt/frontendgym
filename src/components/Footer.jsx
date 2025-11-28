// src/components/Footer.jsx
import React from "react";
import footerLinks from "../data/footerLinks";

/* small inline logo — replace with <img src="/logo.png" /> if you prefer */
function Logo({ className = "" }) {
  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <svg viewBox="0 0 32 32" className="w-10 h-10 rounded-lg" xmlns="http://www.w3.org/2000/svg" aria-hidden>
        <defs>
          <linearGradient id="g1" x1="0" x2="1">
            <stop offset="0" stopColor="#06b6d4" />
            <stop offset="1" stopColor="#2563eb" />
          </linearGradient>
        </defs>
        <rect width="32" height="32" rx="8" fill="url(#g1)" />
        <path d="M9 17c2-2 6-5 9-6 1 3-2 7-6 10-1-1-3-2-3-4Z" fill="white" opacity="0.95" />
      </svg>
      <span className="text-lg font-semibold tracking-tight text-gray-900">GymFlow</span>
    </div>
  );
}

function FooterColumn({ title, items }) {
  return (
    <div>
      <h4 className="text-sm font-semibold text-gray-900 mb-3">{title}</h4>
      <ul className="space-y-2 text-gray-600 text-sm">
        {items.map((l) => (
          <li key={l.href}>
            <a
              href={l.href}
              className="block px-2 py-1 rounded-md transition-colors hover:text-blue-600 hover:bg-blue-50"
            >
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-10">
        {/* Top area: logo & description (centered on mobile) */}
        <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-6 mb-8">
          <div className="flex-1 text-center md:text-left">
            <Logo />
            <p className="mt-3 text-sm text-gray-600 max-w-lg mx-auto md:mx-0">
              Build better member experiences — simple, fast and focused.
            </p>
          </div>

          {/* Optional CTA (keeps spacing on desktop). Remove if not needed */}
          <div className="mt-4 md:mt-0 flex items-center justify-center md:justify-end">
            <div className="hidden md:inline-flex items-center gap-3">
              <a
                href="#contact-sales"
                className="px-4 py-2 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-md hover:opacity-95 transition"
              >
                 Contact Sales
              </a>
            </div>
          </div>
        </div>

        {/* links grid */}
        <div className="w-full">
          {/* Desktop: four columns. Mobile: stacked & centered */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 text-center sm:text-left">
            <div className="mx-auto sm:mx-0">
              <FooterColumn title="Product" items={footerLinks.product} />
            </div>

            <div className="mx-auto sm:mx-0">
              <FooterColumn title="Company" items={footerLinks.company} />
            </div>

            <div className="mx-auto sm:mx-0">
              <FooterColumn title="Resources" items={footerLinks.resources} />
            </div>

            <div className="mx-auto sm:mx-0">
              <FooterColumn title="Legal" items={footerLinks.legal} />
            </div>
          </div>
        </div>

        {/* divider */}
        <div className="border-t border-gray-100 mt-8" />

        {/* bottom row: centered on mobile, spaced on desktop */}
        <div className="mt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            {/* Keep single logo here only if you want — currently using only text copyright */}
            <div className="text-sm text-gray-600 text-center md:text-left">
              © {year} GymFlow. All rights reserved.
            </div>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="https://twitter.com/"
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-md hover:bg-gray-50 transition-colors text-gray-600"
              aria-label="Twitter"
            >
              {/* twitter icon */}
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
                <path d="M8.29 20c7.547 0 11.675-6.155 11.675-11.496 0-.175 0-.349-.012-.522A8.18 8.18 0 0022 5.922a8.273 8.273 0 01-2.357.637A4.077 4.077 0 0021.448 4.1a8.193 8.193 0 01-2.605.981A4.095 4.095 0 0015.447 3c-2.266 0-4.103 1.82-4.103 4.064 0 .318.036.627.104.924A11.615 11.615 0 013 4.893a4.047 4.047 0 00-.555 2.044c0 1.411.72 2.655 1.815 3.383a4.073 4.073 0 01-1.857-.508v.05c0 1.968 1.404 3.608 3.267 3.983a4.12 4.12 0 01-1.852.07c.522 1.61 2.037 2.78 3.83 2.815A8.233 8.233 0 012 18.407 11.616 11.616 0 008.29 20" />
              </svg>
            </a>

            <a
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-md hover:bg-gray-50 transition-colors text-gray-600"
              aria-label="GitHub"
            >
              {/* github icon */}
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
                <path d="M12 .297a12 12 0 00-3.79 23.4c.6.113.82-.263.82-.583 0-.287-.01-1.043-.015-2.047-3.338.724-4.042-1.61-4.042-1.61-.546-1.39-1.333-1.762-1.333-1.762-1.089-.744.083-.729.083-.729 1.205.085 1.84 1.246 1.84 1.246 1.07 1.835 2.807 1.305 3.492.997.108-.776.418-1.305.76-1.605-2.665-.303-5.466-1.332-5.466-5.93 0-1.31.467-2.381 1.234-3.22-.123-.303-.535-1.523.117-3.176 0 0 1.007-.322 3.3 1.23a11.5 11.5 0 016 0c2.29-1.552 3.297-1.23 3.297-1.23.653 1.653.24 2.873.118 3.176.77.84 1.233 1.91 1.233 3.22 0 4.61-2.804 5.625-5.475 5.92.43.372.823 1.102.823 2.222 0 1.604-.015 2.897-.015 3.293 0 .322.216.701.825.582A12 12 0 0012 .297" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
