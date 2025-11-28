// frontend/src/api/analytics.js
// Small wrapper around your axios "api" instance for KPIs with in-memory cache and timeout.

import api from "../lib/api";

let cached = null;
let cacheTs = 0;
const CACHE_TTL_MS = 30 * 1000; // 30 seconds cache for instant UX

/**
 * Fetch KPIs with caching.
 * Returns the normalized payload: the object that your backend returns in `data`.
 *
 * Backend response shapes handled:
 *  - { ok: true, data: {...} }
 *  - { data: {...} }
 *  - {...} (raw)
 */
export async function apiGetKpis({ force = false } = {}) {
  const now = Date.now();
  if (!force && cached && (now - cacheTs) < CACHE_TTL_MS) {
    return { ok: true, data: cached, fromCache: true };
  }

  try {
    // override timeout for this call in case backend is under load
    const res = await api.get("/analytics/kpis", { timeout: 60000 });

    // normalize shapes
    const payload = res?.data ?? res;
    // if payload is { ok: true, data: {...} } -> final = payload.data
    const final = payload?.data ?? (payload?.ok === true ? payload : payload);

    // prefer data object if exists
    const data = payload?.data ?? payload;

    // If wrapper: { ok: true, data: {...} }
    const normalized = (payload && payload.ok === true && payload.data) ? payload.data : payload;

    cached = normalized;
    cacheTs = Date.now();

    return { ok: true, data: normalized, fromCache: false };
  } catch (err) {
    // On network error, return cached value if available (graceful offline experience)
    if (cached) {
      return { ok: true, data: cached, fromCache: true, error: err?.message || String(err) };
    }
    // Otherwise bubble error
    const message = err?.response?.data?.error || err?.message || "Failed to fetch KPIs";
    return Promise.reject(new Error(message));
  }
}
