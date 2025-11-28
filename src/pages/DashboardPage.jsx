// frontend/src/pages/DashboardPage.jsx
import React, { useEffect, useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import StatCard from "../components/StatCard";
import QuickAction from "../components/QuickAction";
import Checkins from "../components/Checkins";
import ClassesList from "../components/ClassesList";
import { apiListMembers } from "../api/members";
import { apiListOrgSubscriptions } from "../api/subscriptions";
import api from "../lib/api"; // small helper to call backend (already used elsewhere)

/* demo components kept for checkins/classes if not wired */
const demoCheckins = [
  { name: "Member #1", when: "1 minute ago" },
  { name: "Member #2", when: "2 minutes ago" },
  { name: "Member #3", when: "3 minutes ago" },
  { name: "Member #4", when: "4 minutes ago" },
  { name: "Member #5", when: "5 minutes ago" },
];

const demoClasses = [
  { title: "Yoga Flow", time: "10:00 AM", attendance: "5/20" },
  { title: "HIIT Training", time: "11:30 AM", attendance: "12/15" },
  { title: "Strength & Conditioning", time: "2:00 PM", attendance: "8/20" },
  { title: "Spin Class", time: "5:30 PM", attendance: "15/20" },
  { title: "CrossFit", time: "7:00 PM", attendance: "10/15" },
];

// helper: makes a subtle tint color for gradient (simple approach)
function makeSecondaryColor(hex = "#0ea5e9") {
  try {
    const h = hex.replace("#", "");
    const r = parseInt(h.substring(0, 2), 16);
    const g = parseInt(h.substring(2, 4), 16);
    const b = parseInt(h.substring(4, 6), 16);
    const mix = (v) => Math.min(255, Math.round(v + (255 - v) * 0.35));
    const rr = mix(r), gg = mix(g), bb = mix(b);
    return `rgb(${rr},${gg},${bb})`;
  } catch {
    return "#6ee7b7";
  }
}

export default function DashboardPage() {
  const navigate = useNavigate();

  // org / user info
  const [org, setOrg] = useState(null);
  const [orgLoading, setOrgLoading] = useState(true);

  // members (we still load members to populate member counts)
  const [members, setMembers] = useState([]);
  const [loadingMembers, setLoadingMembers] = useState(true);
  const [membersError, setMembersError] = useState(null);

  // subscriptions (optional)
  const [orgSubs, setOrgSubs] = useState([]);
  const [loadingSubs, setLoadingSubs] = useState(true);
  const [subsError, setSubsError] = useState(null);

  // load org / user (me)
  async function loadOrg() {
    setOrgLoading(true);
    try {
      const res = await api.get("/auth/me");
      const user = res?.data?.user ?? res?.user ?? res?.data ?? null;
      const orgFromUser = user?.org ?? null;
      setOrg(orgFromUser || null);
    } catch (err) {
      console.error("Failed to load org/user", err);
      setOrg(null);
    } finally {
      setOrgLoading(false);
    }
  }

  // load members
  async function loadMembers() {
    setLoadingMembers(true);
    setMembersError(null);
    try {
      const res = await apiListMembers();
      const list = res?.data?.data ?? res?.data ?? res?.members ?? res;
      setMembers(Array.isArray(list) ? list : []);
    } catch (err) {
      console.error("Failed to load members", err);
      setMembersError(err?.message || "Failed to load members");
      setMembers([]);
    } finally {
      setLoadingMembers(false);
    }
  }

  // load org subscriptions
  async function loadSubscriptions() {
    setLoadingSubs(true);
    setSubsError(null);
    try {
      const res = await apiListOrgSubscriptions();
      const arr = Array.isArray(res?.data)
        ? res.data
        : Array.isArray(res?.data?.data)
        ? res.data.data
        : Array.isArray(res?.data?.result)
        ? res.data.result
        : res?.data ?? res;
      setOrgSubs(Array.isArray(arr) ? arr : []);
    } catch (err) {
      console.error("Failed to load subscriptions", err);
      setSubsError(err?.message || "Failed to load subscriptions");
      setOrgSubs([]);
    } finally {
      setLoadingSubs(false);
    }
  }

  useEffect(() => {
    // initial loads
    loadOrg();
    loadMembers();
    loadSubscriptions();

    // refresh every 60s
    const id = setInterval(() => {
      loadMembers();
      loadSubscriptions();
    }, 60 * 1000);

    return () => clearInterval(id);
  }, []);

  // formatting helpers
  const numberFormatter = useMemo(() => new Intl.NumberFormat("en-IN"), []);
  const fmtMoney = (v) => `₹${numberFormatter.format(Number(v || 0))}`;

  // computed KPIs
  const monthlyRevenue = useMemo(() => {
    if (!Array.isArray(orgSubs) || orgSubs.length === 0) return 0;
    const now = new Date();
    return orgSubs.reduce((sum, s) => {
      try {
        const d = s?.startDate ? new Date(s.startDate) : null;
        if (!d) return sum;
        if (d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth()) {
          return sum + (Number(s.price) || 0);
        }
        return sum;
      } catch {
        return sum;
      }
    }, 0);
  }, [orgSubs]);

  const activeMembersCount = useMemo(() => {
    if (!Array.isArray(members)) return 0;
    return members.filter((m) => m.status === "active" || m.isActive === true).length;
  }, [members]);

  const checkinsToday = useMemo(() => {
    if (!Array.isArray(members)) return 0;
    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);
    const todayEnd = new Date();
    todayEnd.setHours(23, 59, 59, 999);
    return members.reduce((acc, m) => {
      if (m?.lastCheckinAt) {
        const d = new Date(m.lastCheckinAt);
        if (d >= todayStart && d <= todayEnd) return acc + 1;
      }
      if (Array.isArray(m?.checkins) && m.checkins.length > 0) {
        const todays = m.checkins.filter((c) => {
          const d = new Date(c);
          return d >= todayStart && d <= todayEnd;
        });
        return acc + todays.length;
      }
      return acc;
    }, 0);
  }, [members]);

  const retentionRate = useMemo(() => {
    const total = Array.isArray(members) ? members.length : 0;
    if (!total) return 0;
    return Math.round((activeMembersCount / total) * 100);
  }, [members, activeMembersCount]);

  // quick computed fallback values
  const totalMembers = members.length;
  const inactive = totalMembers - activeMembersCount;
  const now = new Date();
  const thisMonthCount = members.filter((m) => {
    if (!m.createdAt) return false;
    const d = new Date(m.createdAt);
    return d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth();
  }).length;

  // hero color handling: use org.branding.primaryColor if present
  const primaryColor = org?.branding?.primaryColor || "#0ea5e9";
  const secondaryColor = makeSecondaryColor(primaryColor);

  // display title: show org name if loaded, otherwise generic
  const heroTitle = org?.name ? `Welcome back, ${org.name}!` : "Welcome back, there!";

  return (
    <div className="w-full bg-gray-50">
      <div className="px-4 md:px-8 lg:px-12 py-6">
        <div className="mb-6">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold leading-tight">
            {heroTitle} <span className="text-2xl md:text-3xl">👋</span>
          </h1>
          <p className="text-gray-600 mt-2 max-w-3xl">Here's what's happening with your gym today</p>
        </div>

        {/* ===== BEAUTIFUL MODERN HERO ===== */}
        <div className="relative mb-10">
          {/* Background gradient */}
          <div
            className="absolute inset-0 rounded-2xl"
            style={{
              background: `linear-gradient(135deg, ${primaryColor} 0%, ${secondaryColor} 60%, #ffffff 120%)`,
            }}
          ></div>

          {/* Glow overlay */}
          <div className="absolute inset-0 rounded-2xl bg-white/10 backdrop-blur-sm"></div>

          {/* Decorative wave bottom */}
          <svg
            className="absolute bottom-0 left-0 w-full opacity-30"
            height="70"
            viewBox="0 0 1440 320"
            preserveAspectRatio="none"
          >
            <path
              fill="white"
              d="M0,160L60,144C120,128,240,96,360,112C480,128,600,192,720,202.7C840,213,960,171,1080,170.7C1200,171,1320,213,1380,234.7L1440,256L1440,0L1380,0C1320,0,1200,0,1080,0C960,0,840,0,720,0C600,0,480,0,360,0C240,0,120,0,60,0L0,0Z"
            />
          </svg>

          {/* CONTENT */}
          <div className="relative z-10 p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-10">

            {/* LEFT TEXT */}
            <div className="flex-1 text-white">
              <p className="mt-3 text-white/90 text-base md:text-lg max-w-xl">
                Stay on top of today’s performance — track members, check-ins,
                subscriptions and growth all in one powerful dashboard.
              </p>

              {/* ACTION BUTTONS */}
              <div className="mt-6 flex flex-wrap gap-4">
                <button
                  onClick={() => navigate("/dashboard/analytics")}
                  className="bg-white text-sky-700 font-semibold px-5 py-2.5 rounded-xl shadow hover:scale-105 transition"
                >
                  📊 View Analytics
                </button>

                <button
                  onClick={() => navigate("/dashboard/members")}
                  className="bg-white/20 backdrop-blur-md border border-white/40 text-white px-5 py-2.5 rounded-xl hover:bg-white/30 transition"
                >
                  👥 Manage Members
                </button>
              </div>
            </div>

            {/* RIGHT BOX – GYM BRAND CARD */}
            <div className="w-full md:w-80 bg-white/95 shadow-xl rounded-2xl p-5 backdrop-blur-md">
              <div className="flex items-center gap-4">
                {/* LOGO */}
                <div className="w-14 h-14 rounded-xl bg-sky-50 flex items-center justify-center">
                  {org?.branding?.logoUrl ? (
                    <img
                      src={org.branding.logoUrl}
                      className="w-12 h-12 object-contain"
                      alt="Gym Logo"
                    />
                  ) : (
                    <span className="text-3xl">🏋️</span>
                  )}
                </div>

                <div>
                  <div className="text-lg font-semibold text-gray-800">
                    {org?.name || "Your Gym"}
                  </div>
                </div>
              </div>

              <hr className="my-4 border-gray-200" />

              <div className="text-sm text-gray-700 font-medium">
                Today’s Growth Tip
              </div>
              <p className="text-xs text-gray-500 mt-1">
                Encourage inactive members with a special offer, boost retention this week.
              </p>
            </div>
          </div>
        </div>
        {/* --- end hero --- */}

        {/* KPI CARDS - keep these as the single source of truth for numbers (no duplication in hero) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <StatCard
            title="Monthly Revenue"
            value={loadingSubs && orgSubs.length === 0 ? "…" : fmtMoney(monthlyRevenue)}
            delta={loadingSubs ? "…" : ""}
            icon="₹"
          />
          <StatCard title="Active Members" value={loadingMembers && members.length === 0 ? "…" : String(activeMembersCount)} delta={loadingMembers ? "…" : ""} icon="👥" />
          <StatCard title="Check-ins Today" value={loadingMembers && members.length === 0 ? "…" : String(checkinsToday)} delta={loadingMembers ? "…" : ""} icon="📈" />
          <StatCard title="Retention Rate" value={loadingMembers && members.length === 0 ? "…" : `${retentionRate}%`} delta={loadingMembers ? "…" : ""} icon="↗" />
        </div>

        <div className="mb-2">
          <h2 className="text-2xl font-bold">Quick Actions</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <QuickAction title="Add Member" icon="➕" to="/dashboard/members" />
          <QuickAction title="Create Plan" icon="📝" onClick={() => navigate("/dashboard/plans")} />
          <QuickAction title="Schedule Class" icon="📅" onClick={() => navigate("/dashboard/classes")} />
          <QuickAction title="View Reports" icon="📊" onClick={() => navigate("/dashboard/analytics")} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg p-6 shadow-sm">
            <div className="text-sm text-gray-500">Total Members</div>
            <div className="text-3xl font-bold mt-2">{loadingMembers ? "…" : totalMembers}</div>
          </div>
          <div className="bg-white rounded-lg p-6 shadow-sm">
            <div className="text-sm text-gray-500">Active</div>
            <div className="text-3xl font-bold text-green-600 mt-2">{loadingMembers ? "…" : activeMembersCount}</div>
          </div>
          <div className="bg-white rounded-lg p-6 shadow-sm">
            <div className="text-sm text-gray-500">Inactive</div>
            <div className="text-3xl font-bold mt-2">{loadingMembers ? "…" : inactive}</div>
          </div>
          <div className="bg-white rounded-lg p-6 shadow-sm">
            <div className="text-sm text-gray-500">This Month</div>
            <div className="text-3xl font-bold mt-2">{loadingMembers ? "…" : thisMonthCount}</div>
          </div>
        </div>

        {membersError && <div className="mb-6 p-4 rounded bg-red-50 text-red-700 border border-red-100">Error loading members: {membersError}</div>}
        {subsError && <div className="mb-6 p-4 rounded bg-yellow-50 text-yellow-700 border border-yellow-100">Warning loading subscriptions: {subsError}</div>}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <Checkins items={demoCheckins} />
          <ClassesList classes={demoClasses} />
        </div>
      </div>
    </div>
  );
}
