// frontend/src/lib/api.js
import axios from "axios";

const API_BASE = import.meta.env.VITE_API_URL || "https://backend-gym-liard.vercel.app/api/v1";

const api = axios.create({
  baseURL: API_BASE,
  withCredentials: true, // allow cookie auth if server sets cookies
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
  timeout: 15000,
});

// REQUEST INTERCEPTOR: attach Authorization header from localStorage if present (non-cookie)
api.interceptors.request.use(
  (config) => {
    try {
      const token = localStorage.getItem("token");
      if (token) {
        config.headers = config.headers || {};
        config.headers.Authorization = `Bearer ${token}`;
      }
    } catch (e) {
      console.error("Token read failed", e);
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// RESPONSE INTERCEPTOR: normalize 401 handling but do NOT force redirect here.
// Let UI decide how to handle (toast + redirect).
api.interceptors.response.use(
  (resp) => resp,
  (error) => {
    // If server returns 401, remove any stored token (client-side)
    if (error?.response?.status === 401) {
      try {
        localStorage.removeItem("token");
      } catch (e) {}
      // Return a normalized error to the caller
      return Promise.reject({
        isAuthError: true,
        status: 401,
        message: error.response?.data?.message || "Unauthorized",
        original: error,
      });
    }
    return Promise.reject(error);
  }
);

export default api;
