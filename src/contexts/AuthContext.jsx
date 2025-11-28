// frontend/src/contexts/AuthContext.jsx
import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { apiSignIn, apiSignUp, apiSignOut, apiMe } from "../api/auth";

const AuthContext = createContext(null);

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); // initial auth loading

  // safe token helpers
  const getToken = () => {
    try {
      return localStorage.getItem("token");
    } catch {
      return null;
    }
  };

  const setToken = (token) => {
    try {
      if (token) localStorage.setItem("token", token);
      else localStorage.removeItem("token");
    } catch {}
  };

  // load current user if token exists
  const loadMe = useCallback(async () => {
    const token = getToken();

    // If there is no token, do not call /me
    if (!token) {
      setUser(null);
      setLoading(false);
      return { ok: false, error: "No token" };
    }

    setLoading(true);
    try {
      const res = await apiMe();
      if (res.ok && (res.user || res.data?.user)) {
        const u = res.user || res.data.user;
        setUser(u);
        setLoading(false);
        return { ok: true, user: u };
      } else {
        // token invalid/expired
        setToken(null);
        setUser(null);
        setLoading(false);
        return { ok: false, error: res.error || "Unauthorized" };
      }
    } catch (err) {
      console.error("loadMe error", err);
      setToken(null);
      setUser(null);
      setLoading(false);
      return { ok: false, error: err?.message || "Failed to load user" };
    }
  }, []);

  // run once on mount
  useEffect(() => {
    loadMe();
  }, [loadMe]);

  // SIGN IN
  // returns result object from apiSignIn (unchanged) but ensures token & user are stored client-side
  const signIn = async (payload) => {
    try {
      const res = await apiSignIn(payload);

      // If API responded with token, persist it
      const token = res?.token ?? res?.data?.token ?? null;
      if (token) setToken(token);

      // If API returned user, set it. Otherwise try loadMe if token present
      const userFromRes = res?.user ?? res?.data?.user ?? null;
      if (res.ok && userFromRes) {
        setUser(userFromRes);
      } else if (res.ok && token && !userFromRes) {
        await loadMe();
      }

      return res;
    } catch (err) {
      console.error("signIn error", err);
      return { ok: false, error: err?.message || "Sign in failed" };
    }
  };

  // SIGN UP
  const signUp = async (payload) => {
    try {
      const res = await apiSignUp(payload);

      const token = res?.token ?? res?.data?.token ?? null;
      if (token) setToken(token);

      const userFromRes = res?.user ?? res?.data?.user ?? null;
      if (res.ok && userFromRes) {
        setUser(userFromRes);
      } else if (res.ok && token && !userFromRes) {
        await loadMe();
      }

      return res;
    } catch (err) {
      console.error("signUp error", err);
      return { ok: false, error: err?.message || "Sign up failed" };
    }
  };

  // SIGN OUT
  // Calls API, clears token & user, and returns structured result
  const signOut = async () => {
    try {
      const res = await apiSignOut();

      // on success or even on server error, ensure client-side is cleared
      try {
        setToken(null);
      } catch {}

      setUser(null);

      if (res && res.ok) {
        return { ok: true, message: res.message || "Signed out" };
      } else {
        // res might be network failure or server returned ok:false
        return { ok: false, error: res?.error || "Sign out failed" };
      }
    } catch (err) {
      // ensure client cleared even on unexpected error
      try {
        setToken(null);
      } catch {}
      setUser(null);
      console.error("signOut error", err);
      return { ok: false, error: err?.message || "Sign out error" };
    }
  };

  const value = {
    user,
    loading,
    signIn,
    signUp,
    signOut,
    refreshMe: loadMe,
    setUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
