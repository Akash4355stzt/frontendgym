// src/pages/CheckinPage.jsx
import React, { useMemo, useState } from "react";

/**
 * CheckinPage (responsive)
 * - Mobile-first layout
 * - Recent check-ins list is primary on small screens
 * - Table view appears on md+ screens
 * - Local state (replace with API calls as needed)
 */

export default function CheckinPage() {
  const initialMembers = [
    { id: "m1", name: "Vikash Kumar", email: "vikash@gmail.com", status: "active" },
    { id: "m2", name: "Anita Singh", email: "anita@gmail.com", status: "active" },
    { id: "m3", name: "Suresh Patel", email: "suresh@gmail.com", status: "inactive" },
  ];

  const initialCheckins = [
    { id: "c1", memberId: "m1", name: "Vikash Kumar", when: new Date(Date.now() - 60 * 1000), method: "kiosk" },
    { id: "c2", memberId: "m2", name: "Anita Singh", when: new Date(Date.now() - 2 * 60 * 1000), method: "app" },
    { id: "c3", memberId: "m1", name: "Vikash Kumar", when: new Date(Date.now() - 3600 * 1000), method: "app" },
  ];

  const [members] = useState(initialMembers);
  const [checkins, setCheckins] = useState(initialCheckins);

  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all"); // all | today | last24
  const [manualModalOpen, setManualModalOpen] = useState(false);
  const [manualForm, setManualForm] = useState({ name: "", email: "", memberId: "" });

  // Derived stats
  const totalCheckins = checkins.length;
  const recentToday = checkins.filter((c) => {
    const d = new Date(c.when);
    const today = new Date();
    return d.toDateString() === today.toDateString();
  }).length;

  // Filtered list for table / list
  const filtered = useMemo(() => {
    const q = (query || "").trim().toLowerCase();
    return checkins
      .filter((c) => {
        if (filter === "today") {
          return new Date(c.when).toDateString() === new Date().toDateString();
        }
        if (filter === "last24") {
          return Date.now() - new Date(c.when).getTime() <= 24 * 3600 * 1000;
        }
        return true;
      })
      .filter((c) => {
        if (!q) return true;
        return (
          (c.name || "").toLowerCase().includes(q) ||
          (c.memberId || "").toLowerCase().includes(q) ||
          (c.method || "").toLowerCase().includes(q)
        );
      })
      .sort((a, b) => new Date(b.when) - new Date(a.when));
  }, [checkins, query, filter]);

  // Quick check-in (simulate scanning or search + check)
  function quickCheckInByName(nameOrEmail) {
    if (!nameOrEmail) return;
    const now = new Date();
    const found = members.find(
      (m) => m.email.toLowerCase() === nameOrEmail.toLowerCase() || m.name.toLowerCase() === nameOrEmail.toLowerCase()
    );

    const record = {
      id: `c_${Date.now()}`,
      memberId: found ? found.id : null,
      name: found ? found.name : nameOrEmail,
      when: now,
      method: found ? "app" : "guest",
    };
    setCheckins((s) => [record, ...s]);
  }

  function handleManualSubmit(e) {
    e.preventDefault();
    if (!manualForm.name.trim()) {
      alert("Name required");
      return;
    }
    const rec = {
      id: `c_${Date.now()}`,
      memberId: manualForm.memberId || null,
      name: manualForm.name.trim(),
      when: new Date(),
      method: "manual",
      note: manualForm.email || "",
    };
    setCheckins((s) => [rec, ...s]);
    setManualForm({ name: "", email: "", memberId: "" });
    setManualModalOpen(false);
  }

  function removeCheckin(id) {
    if (!confirm("Remove this check-in?")) return;
    setCheckins((s) => s.filter((c) => c.id !== id));
  }

  function formatWhen(d) {
    const dt = new Date(d);
    return dt.toLocaleString();
  }

  return (
    <div className="w-full bg-gray-50 min-h-screen">
      <div className="px-4 sm:px-6 md:px-8 lg:px-12 py-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6">
          <div className="flex-1">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold">Check-In</h1>
            <p className="text-gray-600 mt-2">Quickly check members in, view recent activity, and manage records.</p>
          </div>

          <div className="w-full md:w-auto flex justify-start md:justify-end">
            <button
              onClick={() => setManualModalOpen(true)}
              className="px-4 py-2 rounded-2xl bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow text-sm"
            >
              + Manual Check-In
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-sm ring-1 ring-gray-100">
            <div className="text-sm text-gray-500">Total check-ins</div>
            <div className="mt-2 text-2xl font-bold">{totalCheckins}</div>
          </div>
          <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-sm ring-1 ring-gray-100">
            <div className="text-sm text-gray-500">Today</div>
            <div className="mt-2 text-2xl font-bold text-blue-600">{recentToday}</div>
          </div>
          <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-sm ring-1 ring-gray-100">
            <div className="text-sm text-gray-500">Unique members</div>
            <div className="mt-2 text-2xl font-bold">{Array.from(new Set(checkins.map((c) => c.memberId || c.name))).length}</div>
          </div>
          <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-sm ring-1 ring-gray-100">
            <div className="text-sm text-gray-500">Last check-in</div>
            <div className="mt-2 text-2xl font-bold text-sm">
              {checkins.length ? formatWhen(checkins[0].when) : "—"}
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div className="w-full sm:flex-1 flex flex-col sm:flex-row items-start sm:items-center gap-3">
            <div className="relative w-full sm:w-64">
              <span className="absolute inset-y-0 left-3 flex items-center text-gray-400">🔎</span>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search name, method or id..."
                className="pl-10 pr-4 py-2 border rounded-2xl w-full text-sm"
              />
            </div>

            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="px-3 py-2 border rounded-2xl text-sm w-full sm:w-auto"
            >
              <option value="all">All</option>
              <option value="today">Today</option>
              <option value="last24">Last 24h</option>
            </select>

            {/* Quick check-in by selecting a member name (simulates scanning/selecting) */}
            <div className="w-full sm:w-auto">
              <select
                onChange={(e) => {
                  const val = e.target.value;
                  if (!val) return;
                  quickCheckInByName(val);
                  e.target.selectedIndex = 0;
                }}
                className="px-3 py-2 border rounded-2xl w-full text-sm"
                aria-label="Quick check-in select"
              >
                <option value="">Quick check-in...</option>
                {members.map((m) => (
                  <option key={m.id} value={m.email}>
                    {m.name} — {m.email}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="text-sm text-gray-500">Showing <strong>{filtered.length}</strong> records</div>
        </div>

        {/* Layout: Recent list + table (table appears on md+) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
          {/* Recent list (left on large screens, top on mobile) */}
          <div className="col-span-1 bg-white rounded-2xl p-4 sm:p-6 shadow-sm ring-1 ring-gray-100">
            <div className="flex items-center justify-between mb-3">
              <div className="text-lg font-semibold">Recent Check-Ins</div>
              <div className="text-sm text-gray-400">{checkins.length} total</div>
            </div>

            <div className="space-y-3 max-h-[56vh] overflow-auto pr-2">
              {checkins.length === 0 && <div className="text-gray-500">No check-ins yet</div>}
              {checkins.slice(0, 50).map((c) => (
                <div
                  key={c.id}
                  className="flex items-center justify-between gap-3 p-2 sm:p-3 rounded-lg hover:bg-gray-50"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 font-medium flex-shrink-0">
                      {c.name ? c.name.charAt(0).toUpperCase() : "G"}
                    </div>
                    <div className="min-w-0">
                      <div className="font-medium text-gray-800 truncate">{c.name}</div>
                      <div className="text-xs text-gray-400 truncate">{formatWhen(c.when)}</div>
                      <div className="text-xs text-gray-400 mt-1">Via {c.method}</div>
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-1">
                    <button
                      onClick={() => {
                        setManualForm({ name: c.name, email: "", memberId: c.memberId || "" });
                        setManualModalOpen(true);
                      }}
                      className="px-2 py-1 text-xs rounded-md border"
                    >
                      Edit
                    </button>
                    <button onClick={() => removeCheckin(c.id)} className="px-2 py-1 text-xs rounded-md border text-red-600">
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Table: hidden below md, spans 2 cols on lg */}
          <div className="col-span-2 bg-white rounded-2xl p-4 sm:p-6 shadow-sm ring-1 ring-gray-100 hidden md:block">
            <div className="flex items-center justify-between mb-3">
              <div className="text-lg font-semibold">All check-ins</div>
              <div className="text-sm text-gray-400">Most recent first</div>
            </div>

            <div className="overflow-auto">
              <table className="min-w-full text-left">
                <thead>
                  <tr className="text-sm text-gray-500">
                    <th className="py-3 px-4">When</th>
                    <th className="py-3 px-4">Member</th>
                    <th className="py-3 px-4">Method</th>
                    <th className="py-3 px-4">Member ID</th>
                    <th className="py-3 px-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((c) => (
                    <tr key={c.id} className="border-t">
                      <td className="py-3 px-4 text-sm text-gray-600">{formatWhen(c.when)}</td>
                      <td className="py-3 px-4"><div className="font-medium">{c.name}</div></td>
                      <td className="py-3 px-4 text-sm text-gray-600">{c.method}</td>
                      <td className="py-3 px-4 text-sm text-gray-500">{c.memberId || "—"}</td>
                      <td className="py-3 px-4">
                        <div className="flex gap-2">
                          <button
                            onClick={() => {
                              setManualForm({ name: c.name, email: "", memberId: c.memberId || "" });
                              setManualModalOpen(true);
                            }}
                            className="px-3 py-1 rounded-md border text-sm"
                          >
                            Edit
                          </button>
                          <button onClick={() => removeCheckin(c.id)} className="px-3 py-1 rounded-md border text-sm text-red-600">Delete</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {filtered.length === 0 && (
                    <tr>
                      <td colSpan={5} className="py-6 px-4 text-center text-gray-500">No records</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="h-12" />
      </div>

      {/* Manual check-in modal */}
      {manualModalOpen && (
        <div className="fixed inset-0 z-50 flex items-start md:items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40" onClick={() => setManualModalOpen(false)} />

          <form
            onSubmit={handleManualSubmit}
            className="relative bg-white rounded-2xl w-full max-w-md p-4 sm:p-6 z-10 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Manual Check-In</h3>
              <button type="button" onClick={() => setManualModalOpen(false)} className="text-gray-500 hover:text-gray-700">✕</button>
            </div>

            <div className="mt-4 space-y-3">
              <div>
                <label className="text-sm font-medium">Member name</label>
                <input
                  value={manualForm.name}
                  onChange={(e) => setManualForm((s) => ({ ...s, name: e.target.value }))}
                  className="w-full mt-1 px-3 py-2 border rounded-lg"
                  required
                />
              </div>

              <div>
                <label className="text-sm font-medium">Email (optional)</label>
                <input
                  value={manualForm.email}
                  onChange={(e) => setManualForm((s) => ({ ...s, email: e.target.value }))}
                  className="w-full mt-1 px-3 py-2 border rounded-lg"
                />
              </div>

              <div>
                <label className="text-sm font-medium">Existing member</label>
                <select
                  value={manualForm.memberId}
                  onChange={(e) => setManualForm((s) => ({ ...s, memberId: e.target.value }))}
                  className="w-full mt-1 px-3 py-2 border rounded-lg"
                >
                  <option value="">— not linked —</option>
                  {members.map((m) => <option key={m.id} value={m.id}>{m.name} — {m.email}</option>)}
                </select>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-end gap-3">
              <button type="button" onClick={() => setManualModalOpen(false)} className="px-4 py-2 rounded-2xl border">Cancel</button>
              <button type="submit" className="px-4 py-2 rounded-2xl bg-green-600 text-white">Check In</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
