// src/App.jsx
import React from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import FeaturesSection from "./components/FeaturesSection";
import PricingSection from "./components/PricingSection";
import TestimonialsSection from "./components/TestimonialsSection";
import Footer from "./components/Footer";

import ProtectedRoute from "./components/ProtectedRoute";
import AdminLayout from "./components/AdminLayout";

import DashboardPage from "./pages/DashboardPage";
import MembersPage from "./pages/MembersPage";
import SubscriptionPage from "./pages/SubscriptionPage"; // <-- added
import PlansPage from "./pages/PlansPage";
import ClassesPage from "./pages/ClassesPage";
import CheckinPage from "./pages/CheckinPage";
import BrandingPage from "./pages/BrandingPage";
import AnalyticsPage from "./pages/AnalyticsPage";
import SettingsPage from "./pages/SettingsPage";
import TestConnection from "./pages/TestConnection";
import AuthPage from "./pages/AuthPage";
import PublicHome from "./pages/PublicHome"; // <- make sure this file exists
import ResetPasswordPage from "./pages/ResetPasswordPage";

import "./App.css";

// Public landing wrapper
function PublicHomeWrapper() {
  return (
    <>
      <HeroSection />
      <FeaturesSection />
      <PricingSection />
      <TestimonialsSection />
    </>
  );
}

export default function App() {
  const location = useLocation();

  // hide Navbar/Footer for dashboard routes
  const hideLayout = location.pathname.startsWith("/dashboard");

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-blue-50 flex flex-col">
      {!hideLayout && <Navbar />}

      <main className="flex-1">
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<PublicHomeWrapper />} />
          <Route path="/auth" element={<AuthPage />} />
          {/* Reset password page (public) */}
          <Route path="/reset-password" element={<ResetPasswordPage />} />
          <Route path="/test" element={<TestConnection />} />

          {/* Protected dashboard routes */}
          {/* Dashboard + nested pages */}
          <Route
            path="/dashboard/*"
            element={
              <ProtectedRoute>
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            {/* /dashboard */}
            <Route index element={<DashboardPage />} />

            {/* /dashboard/members */}
            <Route path="members" element={<MembersPage />} />

            {/* /dashboard/subscription */}
            <Route path="subscription" element={<SubscriptionPage />} />

            {/* other dashboard routes */}
            <Route path="plans" element={<PlansPage />} />
            <Route path="classes" element={<ClassesPage />} />
            <Route path="checkin" element={<CheckinPage />} />
            <Route path="branding" element={<BrandingPage />} />
            <Route path="analytics" element={<AnalyticsPage />} />
            <Route path="settings" element={<SettingsPage />} />
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      {!hideLayout && <Footer />}

      {/* ✅ ToastContainer for global toasts */}
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        closeOnClick
        pauseOnHover
        draggable
      />
    </div>
  );
}
