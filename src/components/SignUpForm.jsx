import React, { useState, useRef } from "react";
import ReCAPTCHA from "react-google-recaptcha";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const SITE_KEY = import.meta.env.VITE_RECAPTCHA_SITE_KEY || "";

export default function SignUpForm({ onSuccess }) {
  const { signUp } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [orgName, setOrgName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const recaptchaRef = useRef(null);

  const passwordValid = (pwd) =>
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/.test(pwd);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError("");

    try {
      if (!passwordValid(password)) {
        setError(
          "Password requirement: 8+ chars, uppercase, lowercase, number & special char"
        );
        setBusy(false);
        return;
      }

      let captchaToken = null;
      if (SITE_KEY && recaptchaRef.current) {
        captchaToken = await recaptchaRef.current.executeAsync();
        recaptchaRef.current.reset();
      }

      const payload = { name, email, password, orgName, captchaToken };
      const res = await signUp(payload);

      if (res.ok && (res.user || res.token)) {
        toast.success(res.message || "Account created successfully");
        navigate("/dashboard", { replace: true });
        onSuccess?.();
        return;
      }

      const errMsg = res.error || "Sign-up failed";
      setError(errMsg);
      toast.error(errMsg);
    } catch (err) {
      console.error(err);
      setError(err.message || "Something went wrong. Please try again.");
      toast.error(err.message || "Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={submit} className="space-y-4" aria-label="Sign up form">
      {/* Full Name */}
      <div>
        <label className="block text-sm text-gray-700 mb-1" htmlFor="signup-name">Full name</label>
        <input
          id="signup-name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          type="text"
          required
          autoComplete="name"
          className="w-full px-4 py-2 border rounded-md"
        />
      </div>

      {/* Organization */}
      <div>
        <label className="block text-sm text-gray-700 mb-1" htmlFor="signup-org">Gym / Organization name</label>
        <input
          id="signup-org"
          value={orgName}
          onChange={(e) => setOrgName(e.target.value)}
          type="text"
          required
          placeholder="Captain America Gym"
          className="w-full px-4 py-2 border rounded-md"
        />
      </div>

      {/* Email */}
      <div>
        <label className="block text-sm text-gray-700 mb-1" htmlFor="signup-email">Email</label>
        <input
          id="signup-email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          type="email"
          required
          autoComplete="email"
          className="w-full px-4 py-2 border rounded-md"
        />
      </div>

      {/* Password with Eye Toggle */}
      <div>
        <label className="block text-sm text-gray-700 mb-1" htmlFor="signup-password">Password</label>

        <div className="relative">
          <input
            id="signup-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type={showPassword ? "text" : "password"}
            required
            autoComplete="new-password"
            className="w-full px-4 py-2 border rounded-md pr-10"
          />

          {/* Eye Toggle Icon */}
          <button
            type="button"
            aria-pressed={showPassword}
            aria-label={showPassword ? "Hide password" : "Show password"}
            onClick={() => setShowPassword((prev) => !prev)}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-200 rounded"
          >
            {showPassword ? (
              // Eye-Off Icon
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                  d="M13.875 18.825A10.05 10.05 0 0112 19c-5.523 0-10-4.477-10-10 
               0-1.02.152-2.006.438-2.933M6.18 6.18A10.05 10.05 0 0112 5c5.523 
               0 10 4.477 10 10 0 1.02-.152 2.006-.438 2.933M3 3l18 18" />
              </svg>
            ) : (
              // Eye Icon
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                  d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 
                 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 
                 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
            )}
          </button>
        </div>

        <div className="text-xs text-gray-500 mt-1">
          Use 8+ characters, include uppercase, lowercase, number and special character.
        </div>
      </div>

      {/* Recaptcha */}
      {SITE_KEY ? (
        <ReCAPTCHA sitekey={SITE_KEY} size="invisible" ref={recaptchaRef} />
      ) : (
        <div className="text-xs text-gray-500">Captcha not configured</div>
      )}

      {/* Error */}
      {error && <div role="alert" className="text-sm text-red-600">{error}</div>}

      {/* Submit */}
      <div>
        <button
          type="submit"
          disabled={busy}
          className="px-5 py-2 rounded-md bg-green-600 text-white font-semibold hover:opacity-95 disabled:opacity-60 transition"
        >
          {busy ? "Creating..." : "Create Account"}
        </button>
      </div>
    </form>
  );
}
