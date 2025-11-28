// frontend/src/components/ForgotPasswordForm.jsx
import React, { useState, useRef } from "react";
import ReCAPTCHA from "react-google-recaptcha";
import { apiForgotPassword } from "../api/auth";
import { toast } from "react-toastify";

const SITE_KEY = import.meta.env.VITE_RECAPTCHA_SITE_KEY || "";

export default function ForgotPasswordForm({ onClose }) {
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [devResetLink, setDevResetLink] = useState(null); // show dev reset link if backend returns it
  const recaptchaRef = useRef(null);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setMessage("");
    setDevResetLink(null);

    // simple client-side email check (helps avoid accidental empty submits)
    if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
      toast.error("Please enter a valid email address");
      setBusy(false);
      return;
    }

    try {
      let captchaToken = null;
      if (
        SITE_KEY &&
        recaptchaRef.current &&
        typeof recaptchaRef.current.executeAsync === "function"
      ) {
        try {
          captchaToken = await recaptchaRef.current.executeAsync();
        } catch (e) {
          console.warn("Recaptcha execute failed", e);
        } finally {
          try {
            recaptchaRef.current.reset();
          } catch (_) {}
        }
      }

      const res = await apiForgotPassword({ email, captchaToken });
      if (res.ok) {
        // If backend returns dev resetLink (mailer not configured), display it for testing
        if (res.data?.dev === true || res.dev === true) {
          const link = res.data?.resetLink ?? res.resetLink ?? null;
          if (link) {
            setDevResetLink(link);
            setMessage("DEV: Reset link generated (shown below for testing).");
            toast.success("Reset link generated (dev mode).");
            setBusy(false);
            return;
          }
        }

        setMessage(
          "If an account exists, a reset link will be sent to the email provided. Please check your inbox and spam folder."
        );

        toast.success("If account exists, reset link will be sent.");
      } else {
        // prefer returned error message
        toast.error(
          res.error ||
            (res.data && (res.data.message || JSON.stringify(res.data))) ||
            "Failed to request password reset"
        );
      }
    } catch (err) {
      console.error("Forgot password error", err);
      toast.error(err?.message || "Something went wrong");
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={submit} className="space-y-4">
      <div>
        <label className="block text-sm text-gray-700 mb-1">
          Enter your email
        </label>
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full px-4 py-2 border rounded-md"
          placeholder="you@example.com"
          autoFocus
        />
      </div>

      {SITE_KEY ? (
        <ReCAPTCHA sitekey={SITE_KEY} size="invisible" ref={recaptchaRef} />
      ) : (
        <div className="text-xs text-gray-500">Captcha not configured</div>
      )}

      {message && <div className="text-sm text-green-600">{message}</div>}

      {devResetLink && (
        <div className="rounded bg-gray-50 p-3 border text-sm">
          <div className="font-medium mb-1">
            Dev reset link (for local testing)
          </div>
          <a
            href={devResetLink}
            target="_blank"
            rel="noreferrer"
            className="text-blue-600 underline break-all"
          >
            {devResetLink}
          </a>
        </div>
      )}

      <div className="flex justify-end gap-2">
        <button
          type="button"
          onClick={onClose}
          className="px-4 py-2 border rounded"
          disabled={busy}
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={busy}
          className="px-4 py-2 bg-blue-600 text-white rounded"
        >
          {busy ? "Sending..." : "Send reset link"}
        </button>
      </div>
    </form>
  );
}
