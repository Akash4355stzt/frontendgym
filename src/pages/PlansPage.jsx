// src/pages/PlansPage.jsx
import React, { useMemo, useState } from "react";

/**
 * PlansPage.jsx
 * - Responsive, mobile-first
 * - Cards shown on all sizes; table view appears on md+ screens
 * - Full-width friendly so it can expand inside your AdminLayout
 */

export default function PlansPage() {
  const initial = [
    {
      id: "plan_monthly_basic",
      name: "Basic",
      price: 29,
      interval: "month",
      active: true,
      features: ["Member management", "Basic analytics"],
      iconKey: "basic",
    },
    {
      id: "plan_monthly_pro",
      name: "Pro",
      price: 79,
      interval: "month",
      active: true,
      features: ["Everything in Basic", "Advanced analytics", "Priority support"],
      iconKey: "pro",
    },
    {
      id: "plan_yearly_premium",
      name: "Premium (Yearly)",
      price: 699,
      interval: "year",
      active: false,
      features: ["All Pro features", "Dedicated success manager"],
      iconKey: "premium",
    },
  ];

  const [plans, setPlans] = useState(initial);
  const [query, setQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("all"); // all | active | inactive
  const [showModal, setShowModal] = useState(false);
  const [editingPlan, setEditingPlan] = useState(null);

  // form state
  const blankForm = {
    id: "",
    name: "",
    price: "",
    interval: "month",
    active: true,
    featuresText: "",
    iconKey: "basic",
  };
  const [form, setForm] = useState(blankForm);

  // derived
  const totalPlans = plans.length;
  const activeCount = plans.filter((p) => p.active).length;
  const inactiveCount = totalPlans - activeCount;
  const monthlyRevenueEstimate = plans
    .filter((p) => p.active)
    .reduce((acc, p) => acc + (p.interval === "month" ? Number(p.price || 0) : Number(p.price || 0) / 12), 0);

  const filtered = useMemo(() => {
    const q = (query || "").trim().toLowerCase();
    return plans.filter((p) => {
      if (filterStatus === "active" && !p.active) return false;
      if (filterStatus === "inactive" && p.active) return false;
      if (!q) return true;
      return p.name.toLowerCase().includes(q) || (p.features || []).join(" ").toLowerCase().includes(q);
    });
  }, [plans, query, filterStatus]);

  // --- Icon renderer ---
  function renderIcon(key, size = 48) {
    const s = size;
    const stroke = Math.max(1, Math.round(s * 0.06));
    if (key === "basic") {
      return (
        <svg width={s} height={s} viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" aria-hidden>
          <defs>
            <linearGradient id="gBasic" x1="0" x2="1">
              <stop offset="0%" stopColor="#E6F7FF" />
              <stop offset="100%" stopColor="#DFF3F6" />
            </linearGradient>
          </defs>
          <rect width="48" height="48" rx="10" fill="url(#gBasic)" />
          <path d="M24 6c0 0-9 3-12 8v8c0 9 12 14 12 14s12-5 12-14v-8c-3-5-12-8-12-8z" fill="#D0F0FF" stroke="#2C99C6" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" opacity="0.95" />
          <path d="M18 22c2 3 6 4 10 0" stroke="#0B5C7A" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      );
    }
    if (key === "pro") {
      return (
        <svg width={s} height={s} viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" aria-hidden>
          <defs>
            <linearGradient id="gPro" x1="0" x2="1">
              <stop offset="0%" stopColor="#F3E8FF" />
              <stop offset="100%" stopColor="#EDE5FF" />
            </linearGradient>
          </defs>
          <rect width="48" height="48" rx="10" fill="url(#gPro)" />
          <path d="M28 8L14 28h8l-2 12L34 20h-8l2-12z" fill="#EDE2FF" stroke="#6B21A8" strokeWidth={stroke} strokeLinejoin="round" strokeLinecap="round" />
        </svg>
      );
    }
    // premium
    return (
      <svg width={s} height={s} viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" aria-hidden>
        <defs>
          <linearGradient id="gPremium" x1="0" x2="1">
            <stop offset="0%" stopColor="#FFF7E6" />
            <stop offset="100%" stopColor="#FFF0D9" />
          </linearGradient>
        </defs>
        <rect width="48" height="48" rx="10" fill="url(#gPremium)" />
        <g transform="translate(6,10)">
          <path d="M4 18 L7 6 L12 16 L18 4 L22 18 Z" fill="#FFF1CC" stroke="#B9770E" strokeWidth={stroke * 0.9} strokeLinejoin="round" />
          <circle cx="2" cy="10" r="1.8" fill="#FBBF24" />
          <circle cx="18" cy="10" r="1.8" fill="#FBBF24" />
          <circle cx="12" cy="2" r="1.8" fill="#F59E0B" />
        </g>
      </svg>
    );
  }

  // actions
  const handleAdd = () => {
    setEditingPlan(null);
    setForm(blankForm);
    setShowModal(true);
  };

  const handleEdit = (plan) => {
    setEditingPlan(plan.id);
    setForm({
      id: plan.id,
      name: plan.name,
      price: plan.price,
      interval: plan.interval,
      active: plan.active,
      featuresText: (plan.features || []).join(", "),
      iconKey: plan.iconKey || "basic",
    });
    setShowModal(true);
  };

  const handleDelete = (id) => {
    if (!confirm("Delete this plan? This action cannot be undone.")) return;
    setPlans((s) => s.filter((p) => p.id !== id));
  };

  const submitForm = (e) => {
    e.preventDefault();
    const features = (form.featuresText || "")
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    if (!form.name || !form.name.trim()) {
      alert("Plan name is required");
      return;
    }
    const newPlan = {
      id: form.id || `plan_${form.name.toLowerCase().replace(/\s+/g, "_")}_${Date.now()}`,
      name: form.name.trim(),
      price: Number(form.price || 0),
      interval: form.interval,
      active: !!form.active,
      features,
      iconKey: form.iconKey || "basic",
    };

    if (editingPlan) {
      setPlans((s) => s.map((p) => (p.id === editingPlan ? newPlan : p)));
    } else {
      setPlans((s) => [newPlan, ...s]);
    }
    setShowModal(false);
  };

  return (
    <div className="w-full max-w-full bg-gray-50 min-h-screen">
      <div className="px-4 sm:px-6 md:px-8 lg:px-12 py-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6">
          <div className="w-full md:flex-1">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold">Plans</h1>
            <p className="text-gray-600 mt-2 max-w-3xl">
              Create and manage subscription plans. Offer monthly, yearly or custom billing intervals and highlight features.
            </p>
          </div>

          <div className="w-full md:w-auto flex justify-start md:justify-end">
            <button onClick={handleAdd} className="px-4 py-2 rounded-2xl bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-md text-sm">
              + Add Plan
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-sm ring-1 ring-gray-100">
            <div className="text-sm text-gray-500">Total Plans</div>
            <div className="mt-2 text-2xl font-bold">{totalPlans}</div>
          </div>

          <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-sm ring-1 ring-gray-100">
            <div className="text-sm text-gray-500">Active</div>
            <div className="mt-2 text-2xl font-bold text-green-600">{activeCount}</div>
          </div>

          <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-sm ring-1 ring-gray-100">
            <div className="text-sm text-gray-500">Inactive</div>
            <div className="mt-2 text-2xl font-bold">{inactiveCount}</div>
          </div>

          <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-sm ring-1 ring-gray-100">
            <div className="text-sm text-gray-500">Est. Monthly Revenue</div>
            <div className="mt-2 text-2xl font-bold">${monthlyRevenueEstimate.toFixed(0)}</div>
          </div>
        </div>

        {/* Controls */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
          <div className="w-full sm:w-auto flex items-center gap-3 flex-wrap">
            <div className="relative w-full sm:w-64">
              <span className="absolute inset-y-0 left-3 flex items-center text-gray-400">🔎</span>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search plans or features..."
                className="pl-10 pr-4 py-2 border rounded-2xl w-full text-sm"
              />
            </div>

            <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="px-3 py-2 border rounded-2xl text-sm">
              <option value="all">All plans</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>

          <div className="text-sm text-gray-500">Showing <strong>{filtered.length}</strong> of <strong>{totalPlans}</strong></div>
        </div>

        {/* Cards grid (responsive) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mb-8">
          {filtered.length === 0 && (
            <div className="col-span-full text-center text-gray-500 py-10 bg-white rounded-2xl shadow-sm ring-1 ring-gray-100">
              No plans found. Create a new plan to get started.
            </div>
          )}

          {filtered.map((p) => (
            <article key={p.id} className={`p-4 sm:p-6 rounded-2xl shadow-md flex flex-col ${p.iconKey === "premium" ? "ring-2 ring-yellow-200" : "bg-white ring-1 ring-gray-100"}`}>
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 rounded-lg flex items-center justify-center">{renderIcon(p.iconKey, 40)}</div>

                  <div className="min-w-0">
                    <h3 className="text-lg font-semibold text-gray-900 truncate">{p.name}</h3>
                    <div className="text-sm text-gray-500 mt-1">{p.interval === "month" ? `$${p.price}/mo` : `$${p.price}/yr`}</div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button onClick={() => handleEdit(p)} className="px-3 py-1 rounded-md border text-sm hover:bg-gray-50">Edit</button>
                  <button onClick={() => handleDelete(p.id)} className="px-3 py-1 rounded-md border text-sm text-red-600 hover:bg-red-50">Delete</button>
                </div>
              </div>

              <div className="mt-3 text-sm text-gray-700 flex-1">
                <ul className="list-disc list-inside space-y-1">
                  {(p.features || []).slice(0, 6).map((f, idx) => (
                    <li key={idx} className="truncate">{f}</li>
                  ))}
                </ul>
              </div>

              <div className="mt-4 flex items-center justify-between">
                <div>
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${p.active ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-600"}`}>
                    {p.active ? "Active" : "Inactive"}
                  </span>
                </div>
                <div className="text-xs text-gray-400 truncate">ID: {p.id.replace(/^plan_/, "")}</div>
              </div>
            </article>
          ))}
        </div>

        {/* Table (md+) */}
        <div className="hidden md:block bg-white rounded-2xl shadow-sm ring-1 ring-gray-100 p-4 mb-8">
          <div className="text-lg font-semibold mb-3">All plans</div>
          <div className="overflow-auto">
            <table className="min-w-full text-left">
              <thead>
                <tr className="text-sm text-gray-500 uppercase">
                  <th className="py-3 px-4">Name</th>
                  <th className="py-3 px-4">Price</th>
                  <th className="py-3 px-4">Interval</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Features</th>
                  <th className="py-3 px-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((p) => (
                  <tr key={p.id} className="border-t">
                    <td className="py-4 px-4 flex items-center gap-3">
                      <div className="w-10 h-10 rounded-md bg-blue-50 flex items-center justify-center">{renderIcon(p.iconKey, 36)}</div>
                      <div>
                        <div className="font-medium">{p.name}</div>
                        <div className="text-xs text-gray-400">{p.id}</div>
                      </div>
                    </td>
                    <td className="py-4 px-4">${p.price}</td>
                    <td className="py-4 px-4">{p.interval}</td>
                    <td className="py-4 px-4">
                      <span className={`px-3 py-1 rounded-full text-xs ${p.active ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-600"}`}>
                        {p.active ? "Active" : "Inactive"}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-sm text-gray-700 max-w-sm">{(p.features || []).join(", ")}</td>
                    <td className="py-4 px-4">
                      <div className="flex gap-2">
                        <button onClick={() => handleEdit(p)} className="px-3 py-1 rounded-md border text-sm">Edit</button>
                        <button onClick={() => handleDelete(p.id)} className="px-3 py-1 rounded-md border text-sm text-red-600">Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="h-12" />
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-start md:items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40" onClick={() => setShowModal(false)} />
          <form onSubmit={submitForm} className="relative bg-white rounded-2xl w-full max-w-lg p-4 sm:p-6 z-10 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">{editingPlan ? "Edit Plan" : "Add Plan"}</h3>
              <button type="button" onClick={() => setShowModal(false)} className="text-gray-500 hover:text-gray-700">✕</button>
            </div>

            <div className="mt-4 space-y-3">
              <div>
                <label className="text-sm font-medium text-gray-700">Plan name</label>
                <input
                  value={form.name}
                  onChange={(e) => setForm((s) => ({ ...s, name: e.target.value }))}
                  className="w-full mt-1 px-3 py-2 border rounded-lg"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-sm font-medium text-gray-700">Price</label>
                  <input
                    type="number"
                    value={form.price}
                    onChange={(e) => setForm((s) => ({ ...s, price: e.target.value }))}
                    className="w-full mt-1 px-3 py-2 border rounded-lg"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700">Interval</label>
                  <select
                    value={form.interval}
                    onChange={(e) => setForm((s) => ({ ...s, interval: e.target.value }))}
                    className="w-full mt-1 px-3 py-2 border rounded-lg"
                  >
                    <option value="month">Monthly</option>
                    <option value="year">Yearly</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700">Features (comma separated)</label>
                <input
                  value={form.featuresText}
                  onChange={(e) => setForm((s) => ({ ...s, featuresText: e.target.value }))}
                  className="w-full mt-1 px-3 py-2 border rounded-lg"
                />
                <div className="text-xs text-gray-400 mt-1">Examples: "Member management, Reports, Priority support"</div>
              </div>

              <div className="grid grid-cols-2 gap-3 items-center">
                <label className="flex items-center gap-2">
                  <input type="checkbox" checked={!!form.active} onChange={(e) => setForm((s) => ({ ...s, active: e.target.checked }))} />
                  <span className="text-sm">Active</span>
                </label>

                <div>
                  <label className="text-sm font-medium text-gray-700">Icon type</label>
                  <select value={form.iconKey} onChange={(e) => setForm((s) => ({ ...s, iconKey: e.target.value }))} className="w-full mt-1 px-3 py-2 border rounded-lg">
                    <option value="basic">Basic</option>
                    <option value="pro">Pro</option>
                    <option value="premium">Premium</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-end gap-3">
              <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 rounded-2xl border">
                Cancel
              </button>
              <button type="submit" className="px-4 py-2 rounded-2xl bg-gradient-to-r from-blue-500 to-blue-600 text-white">
                {editingPlan ? "Save changes" : "Create Plan"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
