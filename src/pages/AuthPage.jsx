// frontend/src/pages/AuthPage.jsx
import React, { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import AuthModal from "../components/AuthModal";

/**
 * Simple page wrapper so /auth shows the modal.
 * Closes the modal by navigating back to `/` (or use history.back()).
 */
export default function AuthPage() {
  const navigate = useNavigate();

  const handleClose = useCallback(() => {
    // go back to previous page or to home
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate("/");
    }
  }, [navigate]);

  return <AuthModal open={true} onClose={handleClose} />;
}
