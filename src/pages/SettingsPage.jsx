// src/pages/SettingsPage.jsx
import React, { useEffect, useState } from "react";

/**
 * SettingsPage (updated)
 * - Adds interactive preview buttons (primary & secondary) that react to clicks
 * - Primary button uses settings.primaryColor; secondary uses a subtle outline
 * - Uses localStorage for persistence (demo)
 */

const STORAGE_KEY = "gymflow_settings_v1";

const defaultSettings = {
  brandName: "GymFlow",
  primaryColor: "#10B981",
  timezone: "Asia/Kolkata",
  currency: "USD",
  billingCycle: "monthly",
  autoRenew: true,
  notifyNewSignups: true,
  notifyPayments: true,
  requireMfa: false,
};

function readableTextColor(hex) {
  // Returns "#fff" or "#000" depending on luminance for best contrast
  if (!hex) return "#fff";
  const c = hex.replace("#", "");
  const r = parseInt(c.substring(0, 2), 16);
  const g = parseInt(c.substring(2, 4), 16);
  const b = parseInt(c.substring(4, 6), 16);
  // relative luminance
  const luminance = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
  return luminance > 0.6 ? "#000" : "#fff";
}

export default function SettingsPage() {
  const [settings, setSettings] = useState(defaultSettings);
  const [saved, setSaved] = useState(false);
  const [primaryClickedCount, setPrimaryClickedCount] = useState(0);
  const [secondaryClickedCount, setSecondaryClickedCount] = useState(0);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setSettings(JSON.parse(raw));
    } catch (e) {
      // ignore
    }
  }, []);

  const update = (patch) => {
    setSettings((s) => ({ ...s, ...patch }));
    setSaved(false);
  };

  const handleSave = () => {
    // localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    setSaved(true);
    setTimeout(() => setSaved(false), 1400);
  };

  const handleReset = () => {
    if (!confirm("Reset settings to defaults?")) return;
    setSettings(defaultSettings);
    localStorage.removeItem(STORAGE_KEY);
    setSaved(true);
    setTimeout(() => setSaved(false), 1400);
  };

  // Interactive preview handlers
  const onPrimaryClick = () => {
    setPrimaryClickedCount((c) => c + 1);
    // Example action: show a small toast-like alert (browser alert here for demo)
    alert(`Primary action triggered (${primaryClickedCount + 1})`);
  };

  const onSecondaryClick = () => {
    setSecondaryClickedCount((c) => c + 1);
    alert(`Secondary action triggered (${secondaryClickedCount + 1})`);
  };

  const primaryText = readableTextColor(settings.primaryColor);

  return (
    <div className="w-full bg-gray-50 min-h-screen">
      <div className="px-4 md:px-8 lg:px-12 py-6">
        {/* Header */}
        <div className="flex items-start justify-between gap-6 mb-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold">Settings</h1>
            <p className="text-gray-600 mt-2 max-w-3xl">
              Configure organization settings, billing preferences, notifications, and security.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleSave}
              className="px-4 py-2 rounded-md bg-blue-600 text-white shadow hover:bg-blue-700 transition"
            >
              Save Settings
            </button>
            <button
              onClick={handleReset}
              className="px-4 py-2 rounded-md border text-sm text-gray-700 hover:bg-gray-50 transition"
            >
              Reset
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left: form (2/3) */}
          <div className="lg:col-span-2 space-y-6">
            {/* General */}
            <section className="bg-white rounded-xl p-6 shadow-sm">
              <h2 className="text-lg font-semibold mb-2">General</h2>
              <p className="text-sm text-gray-500 mb-4">
                Organization name, primary color and basic display settings.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Brand name</label>
                  <input
                    value={settings.brandName}
                    onChange={(e) => update({ brandName: e.target.value })}
                    className="mt-1 block w-full border rounded-md px-3 py-2"
                    placeholder="Gym name"
                  />
                  <p className="text-xs text-gray-400 mt-1">Shown in the header and public site</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">Primary color</label>
                  <div className="flex items-center gap-3 mt-1">
                    <input
                      type="color"
                      value={settings.primaryColor}
                      onChange={(e) => update({ primaryColor: e.target.value })}
                      className="w-12 h-10 p-0 border rounded-md"
                      aria-label="Primary color"
                    />
                    <input
                      value={settings.primaryColor}
                      onChange={(e) => update({ primaryColor: e.target.value })}
                      className="block border rounded-md px-3 py-2"
                    />
                  </div>
                  <p className="text-xs text-gray-400 mt-1">Used for buttons & accents (preview right)</p>
                </div>
              </div>
            </section>

            {/* Billing */}
            <section className="bg-white rounded-xl p-6 shadow-sm">
              <h2 className="text-lg font-semibold mb-2">Billing</h2>
              <p className="text-sm text-gray-500 mb-4">Configure currency, billing cycle and auto-renew.</p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm text-gray-700">Currency</label>
                  <select
                    value={settings.currency}
                    onChange={(e) => update({ currency: e.target.value })}
                    className="mt-1 block w-full border rounded-md px-3 py-2"
                  >
                    <option value="USD">USD — $</option>
                    <option value="INR">INR — ₹</option>
                    <option value="EUR">EUR — €</option>
                    <option value="GBP">GBP — £</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm text-gray-700">Billing cycle</label>
                  <select
                    value={settings.billingCycle}
                    onChange={(e) => update({ billingCycle: e.target.value })}
                    className="mt-1 block w-full border rounded-md px-3 py-2"
                  >
                    <option value="monthly">Monthly</option>
                    <option value="yearly">Yearly</option>
                  </select>
                </div>

                <div className="flex items-end">
                  <label className="inline-flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={!!settings.autoRenew}
                      onChange={(e) => update({ autoRenew: e.target.checked })}
                      className="w-4 h-4"
                    />
                    <span className="text-sm">Auto-renew subscriptions</span>
                  </label>
                </div>
              </div>
            </section>

            {/* Notifications */}
            <section className="bg-white rounded-xl p-6 shadow-sm">
              <h2 className="text-lg font-semibold mb-2">Notifications</h2>
              <p className="text-sm text-gray-500 mb-4">Control which events generate notifications.</p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <label className="flex items-center gap-3 p-3 border rounded-md">
                  <input
                    type="checkbox"
                    checked={!!settings.notifyNewSignups}
                    onChange={(e) => update({ notifyNewSignups: e.target.checked })}
                  />
                  <div>
                    <div className="font-medium">New Signups</div>
                    <div className="text-xs text-gray-500">Send emails when a member signs up</div>
                  </div>
                </label>

                <label className="flex items-center gap-3 p-3 border rounded-md">
                  <input
                    type="checkbox"
                    checked={!!settings.notifyPayments}
                    onChange={(e) => update({ notifyPayments: e.target.checked })}
                  />
                  <div>
                    <div className="font-medium">Payments</div>
                    <div className="text-xs text-gray-500">Notify on failed/successful payments</div>
                  </div>
                </label>
              </div>
            </section>

            {/* Security */}
            <section className="bg-white rounded-xl p-6 shadow-sm">
              <h2 className="text-lg font-semibold mb-2">Security</h2>
              <p className="text-sm text-gray-500 mb-4">Control authentication & access options.</p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <label className="flex items-center gap-3 p-3 border rounded-md">
                  <input
                    type="checkbox"
                    checked={!!settings.requireMfa}
                    onChange={(e) => update({ requireMfa: e.target.checked })}
                  />
                  <div>
                    <div className="font-medium">Require MFA for admins</div>
                    <div className="text-xs text-gray-500">Require multi-factor auth for admin accounts</div>
                  </div>
                </label>

                <div className="p-3 border rounded-md">
                  <label className="text-sm text-gray-700">Timezone</label>
                  <select
                    value={settings.timezone}
                    onChange={(e) => update({ timezone: e.target.value })}
                    className="mt-2 block w-full border rounded-md px-3 py-2"
                  >
                    <option value="UTC">UTC</option>
                    <option value="Asia/Kolkata">Asia/Kolkata (IST)</option>
                    <option value="America/New_York">America/New_York (ET)</option>
                    <option value="Europe/London">Europe/London (BST)</option>
                  </select>
                </div>
              </div>
            </section>
          </div>

          {/* Right: preview & quick actions */}
          <aside className="space-y-6">
            {/* Small preview card */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div
                className="rounded-md p-4"
                style={{ backgroundColor: settings.primaryColor, color: primaryText }}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-md bg-white/20 flex items-center justify-center font-bold"
                    style={{ color: settings.primaryColor }}
                  >
                    {settings.brandName ? settings.brandName.charAt(0).toUpperCase() : "G"}
                  </div>
                  <div className="truncate">
                    <div className="font-semibold truncate">{settings.brandName}</div>
                    <div className="text-xs">Pro</div>
                  </div>
                </div>

                <div className="mt-4">
                  {/* Primary button uses selected primary color and readable text */}
                  <button
                    onClick={onPrimaryClick}
                    style={{
                      backgroundColor: settings.primaryColor,
                      color: primaryText,
                      borderRadius: 8,
                      padding: "8px 12px",
                      border: "none",
                      cursor: "pointer",
                      boxShadow: "0 6px 14px rgba(16, 185, 129, 0.12)",
                      fontWeight: 600,
                    }}
                    className="mr-2"
                  >
                    Primary action
                  </button>

                  {/* Secondary button — outlined variant */}
                  <button
                    onClick={onSecondaryClick}
                    style={{
                      backgroundColor: "transparent",
                      color: settings.primaryColor,
                      borderRadius: 8,
                      padding: "8px 12px",
                      border: `2px solid ${settings.primaryColor}`,
                      cursor: "pointer",
                      fontWeight: 600,
                    }}
                  >
                    Secondary
                  </button>
                </div>
              </div>

              <div className="mt-4 text-sm text-gray-500">
                Live preview — brand name and primary color applied instantly.
              </div>
            </div>

            {/* Quick actions */}
            <div className="bg-white rounded-xl p-4 shadow-sm">
              <div className="flex flex-col gap-3">
                <button
                  onClick={() => {
                    setSettings((s) => ({ ...s, brandName: "GymFlow", primaryColor: "#10B981" }));
                    setSaved(false);
                  }}
                  className="w-full px-3 py-2 rounded-md border hover:bg-gray-50"
                >
                  Reset brand preview
                </button>

                <button
                  onClick={() => {
                    navigator.clipboard?.writeText(JSON.stringify(settings, null, 2));
                    alert("Settings copied to clipboard (JSON).");
                  }}
                  className="w-full px-3 py-2 rounded-md border hover:bg-gray-50"
                >
                  Export settings (JSON)
                </button>
              </div>
            </div>

            {/* Save indicator */}
            <div className="bg-white rounded-xl p-4 shadow-sm text-sm text-gray-600">
              <div>
                <div className="font-medium">Saved?</div>
                <div className="mt-1">{saved ? <span className="text-green-600">Yes</span> : "No"}</div>
              </div>
            </div>
          </aside>
        </div>

        <div className="h-20" />
      </div>
    </div>
  );
}
