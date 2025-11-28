import React, { useState, useRef } from "react";
import ReCAPTCHA from "react-google-recaptcha";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const SITE_KEY = import.meta.env.VITE_RECAPTCHA_SITE_KEY || "";

export default function SignInForm({ onSuccess, openForgot }) {
  const { signIn } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const recaptchaRef = useRef(null);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError("");

    try {
      let captchaToken = null;
      if (SITE_KEY && recaptchaRef.current) {
        captchaToken = await recaptchaRef.current.executeAsync();
        recaptchaRef.current.reset();
      }

      const res = await signIn({ email, password, captchaToken });

      if (res.ok && (res.user || res.token)) {
        toast.success(res.message || "Signed in successfully");
        navigate("/dashboard", { replace: true });
        onSuccess?.();
        return;
      }

      const errMsg = res.error || "Sign-in failed";
      setError(errMsg);
      toast.error(errMsg);
    } catch (err) {
      console.error(err);
      setError(err.message || "Something went wrong.");
      toast.error(err.message || "Something went wrong.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={submit} className="space-y-4" aria-label="Sign in form">
      {/* Email */}
      <div>
        <label className="block text-sm text-gray-700 mb-1" htmlFor="signin-email">Email</label>
        <input
          id="signin-email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          type="email"
          required
          autoComplete="email"
          className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-300"
        />
      </div>

      {/* Password with Eye Toggle */}
      <div>
        <label className="block text-sm text-gray-700 mb-1" htmlFor="signin-password">Password</label>

        <div className="relative">
          <input
            id="signin-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type={showPassword ? "text" : "password"}
            required
            autoComplete="current-password"
            className="w-full px-4 py-2 border rounded-md pr-10 focus:outline-none focus:ring-2 focus:ring-blue-300"
          />

          {/* Eye Toggle */}
          <button
            type="button"
            aria-pressed={showPassword}
            aria-label={showPassword ? "Hide password" : "Show password"}
            onClick={() => setShowPassword((prev) => !prev)}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-200 rounded"
          >
            {showPassword ? (
              // Eye-Off
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                  d="M13.875 18.825A10.05 10.05 0 0112 19c-5.523 0-10-4.477-10-10 0-1.02.152-2.006.438-2.933M6.18 6.18A10.05 10.05 0 0112 5c5.523 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7zM3 3l18 18" />
              </svg>
            ) : (
              // Eye
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                  d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Captcha */}
      {SITE_KEY ? (
        <ReCAPTCHA sitekey={SITE_KEY} size="invisible" ref={recaptchaRef} />
      ) : (
        <div className="text-xs text-gray-500">Captcha not configured</div>
      )}

      {error && <div role="alert" className="text-sm text-red-600">{error}</div>}

      {/* Bottom Buttons */}
      <div className="flex items-center justify-between">
        <button
          type="submit"
          disabled={busy}
          className="px-5 py-2 rounded-md bg-blue-600 text-white font-semibold hover:opacity-95 disabled:opacity-60 transition"
        >
          {busy ? "Signing in..." : "Sign In"}
        </button>

        <button
          type="button"
          className="text-sm text-blue-600 underline"
          onClick={() => openForgot?.()}
        >
          Forgot password?
        </button>
      </div>
    </form>
  );
}
