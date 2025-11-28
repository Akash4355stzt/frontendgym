// frontend/src/components/AuthModal.jsx
import React, { useState } from "react";
import SignInForm from "./SignInForm";
import SignUpForm from "./SignUpForm";
import ForgotPasswordForm from "./ForgotPasswordForm";

export default function AuthModal({ open, onClose }) {
  const [tab, setTab] = useState("signin"); // 'signin' | 'signup' | 'forgot'

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />

      <div className="relative w-full max-w-xl mx-4 bg-white rounded-2xl shadow-xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b">
          <div className="flex items-center gap-6">
            <h3 className="text-lg font-semibold">
              {tab === "signin" ? "Sign In" : tab === "signup" ? "Create your account" : "Reset password"}
            </h3>

            {tab !== "forgot" && (
              <div className="flex items-center gap-2 bg-gray-100 rounded-full p-1">
                <button className={`px-3 py-1 rounded-full text-sm ${tab === "signin" ? "bg-white shadow" : "text-gray-600"}`} onClick={() => setTab("signin")}>Sign In</button>
                <button className={`px-3 py-1 rounded-full text-sm ${tab === "signup" ? "bg-white shadow" : "text-gray-600"}`} onClick={() => setTab("signup")}>Sign Up</button>
              </div>
            )}
          </div>

          <button className="text-gray-500 hover:text-gray-700" onClick={onClose} aria-label="Close">✕</button>
        </div>

        <div className="p-6">
          {tab === "signin" && <SignInForm onSuccess={onClose} openForgot={() => setTab("forgot")} />}
          {tab === "signup" && <SignUpForm onSuccess={onClose} />}
          {tab === "forgot" && <ForgotPasswordForm onClose={() => setTab("signin")} />}
        </div>
      </div>
    </div>
  );
}
