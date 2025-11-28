/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      boxShadow: {
        "2xl-soft": "0 35px 60px rgba(2,6,23,0.08)",
        "card-sm": "0 6px 16px rgba(2,6,23,0.06)",
      },
      borderRadius: {
        "2xl": "1rem",
      },
        fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui'],
      }
    },
  },
  plugins: [],
};
