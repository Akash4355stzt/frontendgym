// src/components/HeroSection.jsx
import React from "react";

export default function HeroSection() {
  return (
    <section
      className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12 pt-6 md:pt-12 pb-6 md:pb-10 -mt-4"
      style={{
        background:
          "linear-gradient(180deg, rgba(239,250,255,1) 0%, rgba(241,250,255,1) 35%, rgba(248,252,255,1) 100%)",
      }}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* LEFT */}
        <div className="lg:col-span-7">
          <p className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-1.5 rounded-full text-sm font-semibold mb-6 shadow-sm">
            ⚡ The #1 Gym Management Platform
          </p>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
            Transform Your Gym
            <br />
            Into a{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-400">
              Growth Machine
            </span>
          </h1>

          <p className="text-gray-600 text-lg max-w-xl mb-8">
            Streamline operations, boost member retention, and scale your
            fitness business with the most powerful gym management platform.
          </p>

          <div className="flex flex-wrap gap-10 text-gray-800 font-semibold mb-6">
            <div className="group">
              <p className="text-3xl font-bold text-gray-900 transition-transform duration-200 group-hover:scale-[1.03]">
                50K+
              </p>
              <p className="text-sm text-gray-500">Active Gyms</p>
            </div>
            <div className="group">
              <p className="text-3xl font-bold text-gray-900 transition-transform duration-200 group-hover:scale-[1.03]">
                2M+
              </p>
              <p className="text-sm text-gray-500">Members</p>
            </div>
            <div className="group">
              <p className="text-3xl font-bold text-gray-900 transition-transform duration-200 group-hover:scale-[1.03]">
                98%
              </p>
              <p className="text-sm text-gray-500">Satisfaction</p>
            </div>
          </div>

          {/* CTAs */}
          <div className="flex flex-wrap items-center gap-4 mb-6">
            <a
              href="#get-started"
              className="inline-flex items-center gap-3 px-6 py-3.5 rounded-xl shadow-md bg-gradient-to-r from-blue-600 to-cyan-400 text-white text-base font-medium transform transition-all duration-300 hover:scale-[1.03] hover:shadow-2xl"
            >
              <span>Get Started Free</span>
              <svg
                className="w-4 h-4 opacity-90"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M5 12h14M12 5l7 7-7 7"
                />
              </svg>
            </a>

            <a
              href="#watch-demo"
              className="inline-flex items-center gap-3 px-4 py-2.5 rounded-lg shadow-sm border border-gray-100 bg-white text-sm font-medium transform transition-all duration-300 hover:scale-[1.02] hover:shadow-md"
            >
              <span className="flex items-center justify-center w-9 h-9 rounded-md bg-blue-50">
                <svg
                  className="w-4 h-4 text-blue-600"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
              <span className="text-gray-700">Watch Demo</span>
            </a>
          </div>

          {/* Benefits */}
          {/* Benefits Section (matching size & alignment with hero above) */}
          {/* Benefits Section (enhanced, larger & visually consistent) */}
          <div className="flex flex-wrap items-center gap-12 mt-8 text-base text-gray-700 font-medium">
            {/* Revenue Growth */}
            <div className="flex items-center gap-4 group">
              <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-100 to-blue-100 shadow-sm group-hover:shadow-md transition-all duration-300">
                <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-cyan-400/10 to-blue-500/10 blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <svg
                  className="w-5 h-5 text-cyan-600 transition-transform duration-200 group-hover:-translate-y-0.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M3 17l6-6 4 4 8-8"
                  />
                </svg>
              </div>
              <span>
                <strong className="text-gray-900 font-semibold text-lg">
                  30%
                </strong>{" "}
                avg. revenue growth
              </span>
            </div>

            {/* Better Retention */}
            <div className="flex items-center gap-4 group">
              <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-100 to-blue-100 shadow-sm group-hover:shadow-md transition-all duration-300">
                <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-cyan-400/10 to-blue-500/10 blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <svg
                  className="w-5 h-5 text-cyan-600 transition-transform duration-200 group-hover:-translate-y-0.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M16 11V7a4 4 0 00-8 0v4M3 21h18"
                  />
                </svg>
              </div>
              <span>
                <strong className="text-gray-900 font-semibold text-lg">
                  15%
                </strong>{" "}
                better retention
              </span>
            </div>
          </div>
        </div>

        {/* RIGHT - Image + badges */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          {/* parent allows overflow so badges can float */}
          <div className="relative w-full max-w-[540px] overflow-visible">
            <div className="relative overflow-visible rounded-2xl">
              <div className="rounded-2xl overflow-hidden shadow-2xl-soft relative">
                <img
                  src="https://t4.ftcdn.net/jpg/03/09/97/55/360_F_309975507_OZK8uQHIdKUfSOnMqfXX2B8NPFPMrpq5.jpg"
                  alt="Gym hero"
                  className="w-full h-[360px] sm:h-[420px] md:h-[480px] object-cover object-right-top"
                  loading="lazy"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(255,255,255,0.02) 0%, rgba(12,58,86,0.06) 45%, rgba(255,255,255,0.6) 100%)",
                  }}
                />
              </div>

              {/* Active Members badge - upgraded and interactive */}
              {/* Active Members badge (top-right, half outside) */}
              <div className="absolute z-40 -top-6 right-4 sm:right-6 md:right-10">
                <div
                  className="relative bg-white/60 backdrop-blur-lg rounded-2xl shadow-xl ring-1 ring-blue-100/50 
                  px-5 py-3 flex items-center gap-4 min-w-[180px]
                  transform transition-all duration-300 hover:scale-[1.03] hover:shadow-2xl"
                >
                  <div className="p-3 rounded-xl bg-gradient-to-tr from-blue-500 via-cyan-400 to-blue-300 text-white shadow-md animate-gradient-x">
                    <svg
                      className="w-6 h-6"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M17 20h5v-2a4 4 0 00-4-4h-1M9 20H4v-2a4 4 0 014-4h1M12 7a4 4 0 110 8" />
                    </svg>
                  </div>

                  <div>
                    <p className="text-xs text-gray-600 tracking-wide">
                      Active Members
                    </p>
                    <p className="text-lg font-bold bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                      1,247
                    </p>
                  </div>

                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-500/8 to-cyan-400/8 blur-xl -z-10"></div>
                </div>
              </div>

              {/* Revenue Growth badge (bottom-left, floats) */}
              <div className="absolute z-40 -bottom-8 left-4 sm:left-6 md:left-8">
                <div className="relative bg-white/60 backdrop-blur-lg rounded-2xl shadow-xl ring-1 ring-blue-100/50 px-5 py-4 flex items-center gap-4 min-w-[180px] hover:scale-[1.03] hover:shadow-2xl transition-all duration-300 ease-out">
                  {/* Icon block with animated gradient */}
                  <div className="p-3 rounded-xl bg-gradient-to-tr from-blue-500 via-cyan-400 to-blue-300 text-white shadow-md animate-gradient-x">
                    <svg
                      className="w-6 h-6"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M3 3v18h18M7 14l3-3 4 4 3-3" />
                    </svg>
                  </div>

                  {/* Text content */}
                  <div>
                    <p className="text-xs text-gray-600 tracking-wide">
                      Revenue Growth
                    </p>
                    <p className="text-lg font-bold bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                      +32%
                    </p>
                  </div>

                  {/* Glow effect */}
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-500/10 to-cyan-400/10 blur-xl -z-10"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
