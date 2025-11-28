// frontend/src/api/test.js
const API = import.meta.env.VITE_API_URL || "https://backend-gym-liard.vercel.app/"; // update if needed

export async function pingBackend() {
  const res = await fetch(`${API}/api/v1/auth/test`);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}
