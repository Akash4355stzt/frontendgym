// frontend/vite.config.js
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      // anything under /api will be proxied to backend
      '/api': {
        target: 'https://backend-gym-liard.vercel.app/',
        changeOrigin: true,
        secure: false,
        rewrite: (path) => path, // keep /api prefix
      },
    },
  },
});
