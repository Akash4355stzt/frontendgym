// frontend/src/pages/SubscriptionPage.jsx
import React, { useEffect, useState } from "react";
import {
  apiListOrgSubscriptions,
  apiCreateSubscription,
  apiSubscriptionsByMember,
} from "../api/subscriptions";
import { apiListMembers } from "../api/members";

const PAGE_SIZE = 10;

function formatDate(d) {
  if (!d) return "—";
  try {
    return new Date(d).toLocaleDateString();
  } catch {
    return String(d);
  }
}

function computeRenewal(startDate, frequency) {
  try {
    const d = new Date(startDate);
    const freq = (frequency || "").toLowerCase();
    switch (freq) {
      case "daily":
        d.setDate(d.getDate() + 1);
        break;
      case "weekly":
        d.setDate(d.getDate() + 7);
        break;
      case "monthly":
        d.setMonth(d.getMonth() + 1);
        break;
      case "yearly":
      case "annual":
        d.setFullYear(d.getFullYear() + 1);
        break;
      default:
        d.setMonth(d.getMonth() + 1);
    }
    return d.toISOString();
  } catch {
    return null;
  }
}

function statusColor(status) {
  const s = (status || "").toLowerCase();
  if (s === "active") return "bg-green-50 text-green-700";
  if (s === "past due" || s === "delinquent") return "bg-yellow-50 text-yellow-700";
  if (s === "cancelled" || s === "canceled") return "bg-red-50 text-red-700";
  return "bg-gray-100 text-gray-700";
}

function freqAccent(frequency) {
  const f = (frequency || "").toLowerCase();
  if (f === "monthly") return "from-blue-400 to-cyan-400";
  if (f === "yearly" || f === "annual") return "from-purple-400 to-pink-400";
  if (f === "weekly") return "from-emerald-400 to-green-400";
  if (f === "daily") return "from-yellow-400 to-orange-400";
  return "from-slate-300 to-slate-400";
}

/** helper: returns member id string if s.member is id or object */
function memberIdFromRef(memberRef) {
  if (!memberRef) return null;
  if (typeof memberRef === "string") return memberRef;
  if (typeof memberRef === "object" && (memberRef._id || memberRef.id)) {
    return String(memberRef._id || memberRef.id);
  }
  return null;
}

export default function SubscriptionPage() {
  const [orgSubs, setOrgSubs] = useState([]);
  const [members, setMembers] = useState([]); // all members
  const [availableMembers, setAvailableMembers] = useState([]); // members without subscription
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState(null);

  // form
  const [memberId, setMemberId] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [frequency, setFrequency] = useState("monthly");
  const [paymentMethod, setPaymentMethod] = useState("cash");
  const [startDate, setStartDate] = useState(new Date().toISOString().slice(0, 10));
  const [currency, setCurrency] = useState("INR");
  const [memberSubs, setMemberSubs] = useState([]);
  const [memberLoading, setMemberLoading] = useState(false);

  // pagination
  const [page, setPage] = useState(1);
  const [showAll, setShowAll] = useState(false);

  // load both subscriptions and members then compute availableMembers
  async function loadAll() {
    setLoading(true);
    setError(null);
    try {
      const [subsResp, membersResp] = await Promise.all([
        apiListOrgSubscriptions().catch((e) => ({ ok: false, error: e.message || e })),
        apiListMembers().catch((e) => ({ ok: false, error: e.message || e })),
      ]);

      // normalize subscriptions array
      let arr = [];
      if (subsResp && (subsResp.success === true || subsResp.ok === true)) {
        // support both pages and old shapes
        arr =
          Array.isArray(subsResp.data) ? subsResp.data :
          Array.isArray(subsResp?.data?.data) ? subsResp.data.data : [];
      } else if (subsResp && subsResp.error) {
        console.warn("subscriptions load error", subsResp.error);
      }
      setOrgSubs(Array.isArray(arr) ? arr : []);

      // normalize members array
      let mArr = [];
      if (membersResp && (membersResp.ok === true || membersResp.success === true)) {
        mArr =
          Array.isArray(membersResp.data) ? membersResp.data :
          Array.isArray(membersResp?.data?.data) ? membersResp.data.data : [];
      } else if (membersResp && membersResp.error) {
        console.warn("members load error", membersResp.error);
      }
      setMembers(Array.isArray(mArr) ? mArr : []);

      // compute members who do NOT have a subscription (so they appear in Create Subscription dropdown)
      const subMemberIds = new Set(
        (Array.isArray(arr) ? arr : [])
          .map((s) => memberIdFromRef(s.member))
          .filter(Boolean)
          .map((id) => String(id))
      );

      const available = (Array.isArray(mArr) ? mArr : []).filter((m) => !subMemberIds.has(String(m._id)));
      setAvailableMembers(available);
    } catch (err) {
      console.error("loadAll error", err);
      setError(err.message || "Load failed");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadAll();
  }, []);

  // user selected a member in create form → auto-fill email & phone
  function handleMemberSelect(id) {
    setMemberId(id);
    setError(null);
    const m = members.find((mm) => mm._id === id);
    if (m) {
      setEmail(m.email || "");
      setPhone(m.phone || "");
    } else {
      setEmail("");
      setPhone("");
    }
  }

  async function fetchMemberSubs(id) {
    setMemberLoading(true);
    setError(null);
    try {
      const res = await apiSubscriptionsByMember(id);
      if (!(res && (res.success === true || res.ok === true))) {
        throw new Error(res?.error || res?.message || "Failed to fetch member subscriptions");
      }
      setMemberSubs(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error("fetchMemberSubs", err);
      setError(err.message || "Failed to fetch subscriptions for member");
      setMemberSubs([]);
    } finally {
      setMemberLoading(false);
    }
  }

  const handleCreate = async (e) => {
    e && e.preventDefault();
    setError(null);

    // enforce selecting a member (as you requested)
    if (!memberId) {
      setError("Please select a member to assign this subscription. (Member selection is required)");
      return;
    }
    if (!name || !price || !frequency || !startDate) {
      setError("Please provide plan name, price, frequency and start date.");
      return;
    }

    try {
      setCreating(true);
      const payload = {
        memberId,
        email: email || undefined,
        name,
        price: Number(price),
        currency,
        frequency,
        paymentMethod,
        startDate: new Date(startDate).toISOString(),
      };

      const res = await apiCreateSubscription(payload);
      if (!(res && (res.success === true || res.ok === true))) {
        throw new Error(res?.error || res?.message || "Create failed");
      }

      // created subscription (API returns populated member when possible)
      const created = res.data || (res?.data && res.data.data) || null;
      if (created) {
        if (!created.renewalDate) {
          created.renewalDate = computeRenewal(created.startDate || payload.startDate, created.frequency || frequency);
        }

        // add to org list top
        setOrgSubs((s) => [created, ...(Array.isArray(s) ? s : [])]);

        // remove the member from availableMembers (they now have a subscription)
        setAvailableMembers((prev) => (Array.isArray(prev) ? prev.filter((m) => String(m._id) !== String(memberId)) : prev));

        // fetch member's subscriptions for right-hand panel
        await fetchMemberSubs(memberId);

        // reset form but keep member selection cleared (so they won't appear again to create)
        setName("");
        setPrice("");
        setCurrency("INR");
        setFrequency("monthly");
        setPaymentMethod("cash");
        setStartDate(new Date().toISOString().slice(0, 10));
        setMemberId("");
        setEmail("");
        setPhone("");
      } else {
        // fallback: reload everything
        await loadAll();
      }
    } catch (err) {
      console.error("create subscription err", err);
      setError(err.message || "Create failed");
    } finally {
      setCreating(false);
    }
  };

  // when rendering subscription cards we try to resolve member info either from populated member object
  // or by looking up in members list
  function resolveMemberInfo(memberRef) {
    if (!memberRef) return { name: "—", email: "—", phone: "—" };
    if (typeof memberRef === "object") {
      return { name: memberRef.name || "—", email: memberRef.email || "—", phone: memberRef.phone || "—" };
    }
    const found = members.find((m) => (m._id || m.id) === memberRef);
    if (found) return { name: found.name || "—", email: found.email || "—", phone: found.phone || "—" };
    return { name: "Unknown", email: "—", phone: "—" };
  }

  // pagination
  const total = (orgSubs || []).length;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const visibleSubs = showAll ? orgSubs : (orgSubs || []).slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <div className="px-6 sm:px-8 lg:px-12 py-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-4xl font-extrabold">Subscription</h1>
          <p className="text-gray-600 mt-1">Create and manage subscriptions for your members</p>
        </div>
      </div>

      {/* top: equal width two columns on large screens */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Form (left) */}
        <div className="bg-white rounded-lg p-6 shadow-sm">
          <h3 className="font-semibold mb-3">Create Subscription</h3>
          <form onSubmit={handleCreate} className="space-y-3">
            <div>
              <label className="text-sm text-gray-700">Member <span className="text-red-500">*</span></label>
              <select
                value={memberId}
                onChange={(e) => handleMemberSelect(e.target.value)}
                className="w-full border rounded px-3 py-2 mt-1"
                required
              >
                <option value="">-- choose member --</option>

                {/* only show members who don't already have a subscription */}
                {availableMembers.map((m) => (
                  <option key={m._id} value={m._id}>{m.name} — {m.email} — {m.phone || "—"}</option>
                ))}
              </select>
              <div className="text-xs text-gray-400 mt-1">Select a member to assign the subscription. Phone & email will auto-fill.</div>
            </div>

            <div>
              <label className="text-sm text-gray-700">Member Phone (auto)</label>
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="phone number"
                className="w-full border rounded px-3 py-2 mt-1"
              />
            </div>

            <div>
              <label className="text-sm text-gray-700">Member Email (auto)</label>
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="member@example.com"
                className="w-full border rounded px-3 py-2 mt-1"
              />
            </div>

            <div>
              <label className="text-sm text-gray-700">Plan name</label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full border rounded px-3 py-2 mt-1"
                placeholder="Monthly Plan"
                required
              />
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className="text-sm text-gray-700">Price</label>
                <input value={price} onChange={(e) => setPrice(e.target.value)} type="number" className="w-full border rounded px-3 py-2 mt-1" required />
              </div>
              <div>
                <label className="text-sm text-gray-700">Currency</label>
                <input value={currency} onChange={(e) => setCurrency(e.target.value)} className="w-full border rounded px-3 py-2 mt-1" />
              </div>
              <div>
                <label className="text-sm text-gray-700">Frequency</label>
                <select value={frequency} onChange={(e) => setFrequency(e.target.value)} className="w-full border rounded px-3 py-2 mt-1">
                  <option value="monthly">monthly</option>
                  <option value="yearly">yearly</option>
                  <option value="weekly">weekly</option>
                  <option value="daily">daily</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-sm text-gray-700">Payment method</label>
                <select value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)} className="w-full border rounded px-3 py-2 mt-1">
                  <option value="cash">cash</option>
                  <option value="upi">upi</option>
                  <option value="card">card</option>
                </select>
              </div>
              <div>
                <label className="text-sm text-gray-700">Start date</label>
                <input value={startDate} onChange={(e) => setStartDate(e.target.value)} type="date" className="w-full border rounded px-3 py-2 mt-1" required />
              </div>
            </div>

            {error && <div className="text-red-500 text-sm">{error}</div>}

            <div className="flex justify-end">
              <button type="submit" disabled={creating} className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-60">
                {creating ? "Creating..." : "Create Subscription"}
              </button>
            </div>
          </form>
        </div>

        {/* Member Subscriptions (right) */}
        <div className="bg-white rounded-lg p-6 shadow-sm">
          <h3 className="font-semibold mb-3">Member Subscriptions</h3>

          <div className="mb-3">
            <label className="text-sm text-gray-700">Select member</label>
            <select
              onChange={(e) => { setMemberSubs([]); const id = e.target.value; if (id) fetchMemberSubs(id); }}
              className="w-full border rounded px-3 py-2 mt-1"
            >
              <option value="">-- choose member --</option>

              {/* show all members so user can inspect subscriptions */}
              {members.map((m) => (
                <option key={m._id} value={m._id}>{m.name} — {m.email} — {m.phone || "—"}</option>
              ))}
            </select>
          </div>

          {memberLoading ? <div className="text-gray-500">Loading...</div> :
            (memberSubs.length === 0 ? <div className="text-gray-500">No subscriptions for selected member</div> :
              <div className="space-y-2">
                {memberSubs.map((s) => (
                  <div key={s._id} className="border rounded p-3">
                    <div className="font-semibold">{s.name} — {s.price} {s.currency}</div>
                    <div className="text-sm text-gray-500">Start: {formatDate(s.startDate)} • Renewal: {formatDate(s.renewalDate)}</div>
                  </div>
                ))}
              </div>
            )
          }
        </div>
      </div>

      {/* Organization subscriptions moved below with fancy styling + pagination */}
      <div className="bg-white rounded-lg p-6 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold">Organization Subscriptions</h3>
          <div className="text-sm text-gray-500">{total} total</div>
        </div>

        {loading ? (
          <div className="text-gray-500">Loading…</div>
        ) : orgSubs.length === 0 ? (
          <div className="text-gray-500">No subscriptions yet</div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {visibleSubs.map((s) => {
                const mem = resolveMemberInfo(s.member);
                const accent = freqAccent(s.frequency);
                return (
                  <div
                    key={s._id}
                    className="relative overflow-hidden rounded-lg shadow hover:shadow-lg transition transform hover:-translate-y-1 bg-white border"
                  >
                    {/* left gradient accent strip */}
                    <div className={`absolute left-0 top-0 bottom-0 w-2 bg-gradient-to-b ${accent}`} aria-hidden></div>

                    <div className="p-4 pl-6">
                      <div className="flex items-start justify-between">
                        <div className="flex-1 pr-4">
                          <div className="font-semibold text-xl">{s.name}</div>
                          <div className="text-sm text-gray-600 mt-1">{s.price} {s.currency} • {s.frequency}</div>

                          <div className="mt-3 text-sm text-gray-700">
                            Member: <span className="font-medium">{mem.name}</span>
                            <div className="text-sm text-gray-500 mt-1">{mem.email}</div>
                            <div className="text-sm text-gray-500 mt-1">{mem.phone}</div>
                          </div>

                          <div className="text-sm text-gray-500 mt-3">Payment: {s.paymentMethod || "—"}</div>
                        </div>

                        <div className="text-right pl-2">
                          <div className="text-xs text-gray-500">Start: <span className="font-medium">{formatDate(s.startDate)}</span></div>
                          <div className="text-xs text-gray-500 mt-1">Renewal: <span className="font-medium">{formatDate(s.renewalDate)}</span></div>
                          <div className={`mt-3 inline-block px-3 py-1 rounded-full text-xs ${statusColor(s.status)}`}>
                            {s.status || "active"}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* pagination footer */}
            <div className="mt-6 flex flex-col md:flex-row items-center justify-between gap-3">
              <div className="text-sm text-gray-600">
                Showing {showAll ? orgSubs.length : visibleSubs.length} of {orgSubs.length}
              </div>

              <div className="flex items-center gap-2">
                {!showAll && (
                  <>
                    <button
                      onClick={() => setPage((p) => Math.max(1, p - 1))}
                      disabled={page <= 1}
                      className="px-3 py-1 border rounded disabled:opacity-60"
                    >
                      Prev
                    </button>

                    <div className="text-sm px-2">Page {page} of {totalPages}</div>

                    <button
                      onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                      disabled={page >= totalPages}
                      className="px-3 py-1 border rounded disabled:opacity-60"
                    >
                      Next
                    </button>
                  </>
                )}

                <button
                  onClick={() => { setShowAll((s) => !s); setPage(1); }}
                  className="px-3 py-1 border rounded bg-white hover:bg-gray-50"
                >
                  {showAll ? "Show pages" : "Show all"}
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
