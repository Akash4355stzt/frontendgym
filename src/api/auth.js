// frontend/src/api/auth.js
const API_BASE = import.meta.env.VITE_API_URL || "https://backend-gym-delta.vercel.app/api/v1";

/**
 * Parse response body safely (handles empty body / non-json)
 */
async function handleRes(res) {
  // Accept empty text responses
  const text = await res.text().catch(() => "");
  let data = {};
  if (text) {
    try {
      data = JSON.parse(text);
    } catch (e) {
      // If not JSON, keep raw text in a field
      data = { _rawText: text };
    }
  }

  if (!res.ok) {
    const msg = data?.error || data?.message || `HTTP ${res.status}`;
    const err = new Error(msg);
    err.payload = data;
    err.status = res.status;
    throw err;
  }
  return data;
}

function buildHeaders(extra = {}) {
  const headers = { "Content-Type": "application/json", ...(extra || {}) };
  try {
    const token = localStorage.getItem("token");
    if (token) headers.Authorization = `Bearer ${token}`;
  } catch (e) {}
  return headers;
}

/**
 * safeFetch: includes credentials and returns normalized object.
 * On network errors it returns { ok: false, error: <message> } (never throws).
 */
async function safeFetch(url, opts = {}) {
  try {
    opts.credentials = "include"; // important for cookie auth
    opts.headers = buildHeaders(opts.headers);
    const res = await fetch(url, opts);
    const data = await handleRes(res);

    // If server returned token inside response, store it
    const token = data?.token ?? data?.data?.token ?? null;
    if (token) {
      try {
        localStorage.setItem("token", token);
      } catch (e) {}
    }

    // Normalize user + token shape
    if (data?.data?.user || data?.data?.token || data?.user || data?.token) {
      return {
        ok: true,
        success: data.success ?? true,
        message: data.message ?? null,
        user: data.data?.user ?? data.user ?? null,
        token: data.data?.token ?? data.token ?? null,
        data: data.data ?? data,
      };
    }

    // If response is plain ok (no user/token), return data
    return { ok: true, success: data.success ?? true, data };
  } catch (err) {
    // network error or parse error - normalize
    return {
      ok: false,
      error: err.message || "Network error",
      status: err.status || null,
      raw: err.payload ?? null,
    };
  }
}

/* Public API functions */
export async function apiSignIn(payload) {
  return safeFetch(`${API_BASE}/auth/sign-in`, {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function apiSignUp(payload) {
  return safeFetch(`${API_BASE}/auth/sign-up`, {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

/**
 * Sign out:
 * - call server endpoint (POST)
 * - if server confirms ok -> remove client token and return ok
 * - if server call fails -> return the error so UI can show a helpful message
 */
export async function apiSignOut() {
  const res = await safeFetch(`${API_BASE}/auth/sign-out`, {
    method: "POST",
  });

  if (res.ok) {
    // server confirmed sign-out: remove client state
    try {
      localStorage.removeItem("token");
    } catch (e) {}
  }

  return res;
}

export async function apiMe() {
  return safeFetch(`${API_BASE}/auth/me`, {
    method: "GET",
  });
}

export async function apiForgotPassword(payload) {
  return safeFetch(`${API_BASE}/auth/forgot-password`, {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function apiResetPassword(payload) {
  return safeFetch(`${API_BASE}/auth/reset-password`, {
    method: "POST",
    body: JSON.stringify(payload),
  });
}
