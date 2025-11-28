// frontend/src/pages/AnalyticsPage.jsx
import React, { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as ReTooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
} from "recharts";
import api from "../lib/api";

/* ---------- helpers ---------- */
function lastNMonths(n = 7) {
  const arr = [];
  const now = new Date();
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    arr.push({
      label: d.toLocaleString("default", { month: "short" }),
      year: d.getFullYear(),
      month: d.getMonth(),
      date: d,
    });
  }
  return arr;
}

function pctChange(curr, prev) {
  if (prev === 0 && curr === 0) return { text: "0%", isUp: null };
  if (prev === 0) return { text: "↑∞", isUp: true };
  const change = ((curr - prev) / Math.abs(prev)) * 100;
  const rounded = Math.round(change);
  const sign = rounded > 0 ? "+" : "";
  return {
    text: `${sign}${rounded}%`,
    isUp: rounded > 0 ? true : rounded < 0 ? false : null,
  };
}

/* ---------- small UI bits ---------- */

// Small info tooltip component (used for KPI info icon)
function InfoTooltip({ text }) {
  return (
    <div className="relative inline-block ml-2">
      <span
        className="w-5 h-5 inline-flex items-center justify-center rounded-full bg-gray-100 text-gray-600 text-xs cursor-default"
        aria-hidden
      >
        ⓘ
      </span>
      <div
        className="absolute z-30 hidden group-hover:block transform -translate-x-1/2 left-1/2 mt-2 w-64 text-xs text-gray-700 bg-white border shadow-md rounded p-2"
        // We'll show it using CSS below by wrapping parent in group; but to keep it simple
        // we'll add a minimal JS-less hover approach by adding a small style below.
      />
    </div>
  );
}

// Custom chart tooltip shown by Recharts (receives props from Recharts)
function CustomChartTooltip({ active, payload, label, formatter }) {
  if (!active || !payload || !payload.length) return null;

  // payload is an array; render each item
  return (
    <div style={{ pointerEvents: "none", zIndex: 9999 }}>
      <div
        className="bg-white shadow-lg rounded-md border px-3 py-2 text-sm"
        style={{ minWidth: 160 }}
      >
        <div className="text-xs text-gray-500 mb-1">{label}</div>
        {payload.map((p, idx) => {
          const color = (p && p.color) || (p && p.fill) || "#333";
          const name = p.name ?? (p.dataKey ? String(p.dataKey) : "value");
          const raw = p.value ?? "";
          const value = formatter ? formatter(raw, name) : raw;
          return (
            <div key={idx} className="flex items-center gap-2">
              <span
                style={{
                  width: 10,
                  height: 10,
                  background: color,
                  borderRadius: 3,
                  display: "inline-block",
                }}
              />
              <div className="flex-1 text-gray-700">
                <div className="font-medium">{name}</div>
              </div>
              <div className="text-right text-gray-800 font-semibold">
                {value}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ---------- main component ---------- */

export default function AnalyticsPage() {
  const [revenueData, setRevenueData] = useState([]);
  const [membersData, setMembersData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // KPI states
  const [monthlyRevenue, setMonthlyRevenue] = useState(0);
  const [monthlyRevenueDelta, setMonthlyRevenueDelta] = useState({
    text: "",
    isUp: null,
  });

  const [checkinsToday, setCheckinsToday] = useState(0);
  const [checkinsDelta, setCheckinsDelta] = useState({ text: "", isUp: null });

  const [retentionRate, setRetentionRate] = useState(0);
  const [recentActivities, setRecentActivities] = useState([]);

  const numberFormatter = new Intl.NumberFormat("en-IN");

  useEffect(() => {
    async function load() {
      setLoading(true);
      setError(null);

      try {
        const subsPromise = api.get("/subscriptions/org?limit=500", {
          timeout: 60000,
        });
        const membersPromise = api.get("/members?limit=2000", {
          timeout: 60000,
        });

        const results = await Promise.allSettled([subsPromise, membersPromise]);

        const subsResp =
          results[0].status === "fulfilled" ? results[0].value : null;
        const membersResp =
          results[1].status === "fulfilled" ? results[1].value : null;

        const subs = subsResp?.data?.data ?? subsResp?.data ?? subsResp ?? [];
        const members =
          membersResp?.data?.data ?? membersResp?.data ?? membersResp ?? [];

        const months = lastNMonths(7);

        // revenue series
        const revSeries = months.map((m) => {
          const start = new Date(m.year, m.month, 1);
          const end = new Date(m.year, m.month + 1, 0, 23, 59, 59, 999);
          const total = (subs || [])
            .filter(
              (s) =>
                s.startDate &&
                new Date(s.startDate) >= start &&
                new Date(s.startDate) <= end
            )
            .reduce((sum, s) => sum + (Number(s.price) || 0), 0);
          return { month: m.label, revenue: total };
        });

        // members cumulative by month
        const memSeries = months.map((m) => {
          const end = new Date(m.year, m.month + 1, 0, 23, 59, 59, 999);
          const total = (members || []).filter(
            (x) => x.createdAt && new Date(x.createdAt) <= end
          ).length;
          return { month: m.label, members: total };
        });

        setRevenueData(revSeries);
        setMembersData(memSeries);

        // KPIs
        const currentMonthLabel = lastNMonths(1)[0].label;
        const idxCurrent = revSeries.findIndex(
          (r) => r.month === currentMonthLabel
        );
        const currentRev = idxCurrent >= 0 ? revSeries[idxCurrent].revenue : 0;
        const prevRev = idxCurrent > 0 ? revSeries[idxCurrent - 1].revenue : 0;
        setMonthlyRevenue(currentRev || 0);
        setMonthlyRevenueDelta(pctChange(currentRev || 0, prevRev || 0));

        // checkins: last 24h vs previous 24h
        const now = new Date();
        const todayStart = new Date(now);
        todayStart.setHours(0, 0, 0, 0);
        const todayEnd = new Date(now);
        todayEnd.setHours(23, 59, 59, 999);

        const yesterdayStart = new Date(todayStart);
        yesterdayStart.setDate(yesterdayStart.getDate() - 1);
        const yesterdayEnd = new Date(todayStart);
        yesterdayEnd.setMilliseconds(-1);

        const countInRange = (memberList, start, end) =>
          (memberList || []).reduce((acc, m) => {
            if (m?.lastCheckinAt) {
              const d = new Date(m.lastCheckinAt);
              if (d >= start && d <= end) return acc + 1;
            }
            if (Array.isArray(m?.checkins) && m.checkins.length) {
              const todays = m.checkins.filter((c) => {
                const d = new Date(c);
                return d >= start && d <= end;
              });
              return acc + todays.length;
            }
            return acc;
          }, 0);

        const todayCount = countInRange(members, todayStart, todayEnd);
        const yesterdayCount = countInRange(
          members,
          yesterdayStart,
          yesterdayEnd
        );
        setCheckinsToday(todayCount);
        setCheckinsDelta(pctChange(todayCount, yesterdayCount));

        // retention
        const totalMembers = (members || []).length;
        const activeMembers = (members || []).filter(
          (m) => m.status === "active" || m.isActive
        ).length;
        const retention = totalMembers
          ? Math.round((activeMembers / totalMembers) * 100)
          : 0;
        setRetentionRate(retention);

        // recent activities (from checkins, lastCheckinAt, and lastPaymentAt if present)
        const activities = [];
        (members || []).forEach((m) => {
          const name = m.name || m.email || "Member";
          if (Array.isArray(m.checkins)) {
            m.checkins.forEach((t) => {
              const d = new Date(t);
              if (!isNaN(d))
                activities.push({
                  memberName: name,
                  memberEmail: m.email,
                  activity: "Checked in",
                  date: d,
                });
            });
          }
          if (m.lastCheckinAt) {
            const d = new Date(m.lastCheckinAt);
            if (!isNaN(d))
              activities.push({
                memberName: name,
                memberEmail: m.email,
                activity: "Checked in",
                date: d,
              });
          }
          if (m.lastPaymentAt) {
            const d = new Date(m.lastPaymentAt);
            if (!isNaN(d))
              activities.push({
                memberName: name,
                memberEmail: m.email,
                activity: "Payment received",
                date: d,
              });
          }
        });

        activities.sort((a, b) => b.date - a.date);
        setRecentActivities(activities.slice(0, 20));
      } catch (err) {
        console.error("Failed to load analytics data", err);
        setError(err?.message || "Failed to load analytics data");
        setRevenueData([]);
        setMembersData([]);
        setRecentActivities([]);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  // display small delta with color
  const Delta = ({ delta }) => {
    if (!delta) return null;
    const { text, isUp } = delta;
    let cls = "text-gray-500";
    if (isUp === true) cls = "text-green-600";
    if (isUp === false) cls = "text-red-500";
    return <div className={`text-sm font-medium ${cls}`}>{text}</div>;
  };

  // small Info tooltip UI (hover)
  const Info = ({ note }) => {
    return (
      <div className="relative inline-block group">
        <span className="ml-2 w-5 h-5 inline-flex items-center justify-center rounded-full bg-gray-100 text-gray-600 text-xs cursor-pointer">
          ⓘ
        </span>

        <div
          className="
          opacity-0 group-hover:opacity-100 
          transition-opacity duration-150 
          absolute left-1/2 top-full 
          -translate-x-1/2 mt-2
          w-48 bg-white border shadow-md rounded 
          p-3 text-xs text-gray-700 
          z-40 text-center
        "
        >
          {note}
        </div>
      </div>
    );
  };

  return (
    <div className="w-full bg-gray-50 min-h-screen">
      <div className="px-4 md:px-8 lg:px-12 py-6">
        <div className="flex items-start justify-between mb-8">
          <div>
            <h1 className="text-3xl font-extrabold">Analytics</h1>
            <p className="text-gray-600 mt-2">
              Monitor your gym’s performance, revenue trends, and member
              engagement.
            </p>
          </div>
        </div>

        {/* KPI cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-10">
          <div className="bg-white rounded-xl p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <p className="text-sm text-gray-500">Monthly Revenue</p>
                <Info note="Revenue from subscriptions that started this month." />
              </div>
              <Delta delta={monthlyRevenueDelta} />
            </div>
            <h2 className="text-2xl font-bold mt-1">
              ₹{numberFormatter.format(monthlyRevenue)}
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              {loading ? "Updating…" : "Compared to last month"}
            </p>
          </div>

          <div className="bg-white rounded-xl p-5 shadow-sm">
            <div className="flex items-center">
              <p className="text-sm text-gray-500">Active Members</p>
              <Info note="Number of members currently marked active in the system." />
            </div>
            <h2 className="text-2xl font-bold mt-1">
              {membersData.length
                ? membersData[membersData.length - 1]?.members || 0
                : 0}
            </h2>
            <p className="text-sm text-gray-500 mt-1">Cumulative</p>
          </div>

          <div className="bg-white rounded-xl p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <p className="text-sm text-gray-500">Check-ins Today</p>
                <Info note="Number of check-ins recorded in the last 24 hours (from member checkin records)." />
              </div>
              <Delta delta={checkinsDelta} />
            </div>
            <h2 className="text-2xl font-bold mt-1">{checkinsToday}</h2>
            <p className="text-sm text-gray-500 mt-1">Last 24 hours</p>
          </div>

          <div className="bg-white rounded-xl p-5 shadow-sm">
            <div className="flex items-center">
              <p className="text-sm text-gray-500">Retention Rate</p>
              <Info note="Retention = % of registered members currently active. Aim ≥ 70% — higher usually means better recurring visits & revenue." />
            </div>
            <h2 className="text-2xl font-bold mt-1">{retentionRate}%</h2>
            <p className="text-sm text-gray-500 mt-1">Active / Total</p>
          </div>
        </div>

        {/* charts */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          {/* REVENUE chart - wrap with overflow: visible so tooltip is not clipped */}
          <div className="bg-white rounded-xl p-5 shadow-sm">
            <h3 className="text-lg font-semibold mb-4">Revenue Overview</h3>
            <div
              style={{
                width: "100%",
                height: 250,
                minHeight: 200,
                overflow: "visible",
              }}
            >
              <ResponsiveContainer width="100%" height={250}>
                <AreaChart data={revenueData}>
                  <defs>
                    <linearGradient id="revColor" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <ReTooltip
                    // use a function so Recharts passes active/payload/label into our component
                    content={(props) => (
                      <CustomChartTooltip
                        {...props}
                        formatter={(v) => `₹${numberFormatter.format(v)}`}
                      />
                    )}
                    wrapperStyle={{ zIndex: 9999, pointerEvents: "auto" }}
                  />
                  <Area
                    type="monotone"
                    dataKey="revenue"
                    stroke="#3B82F6"
                    fillOpacity={1}
                    fill="url(#revColor)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            {loading && (
              <div className="text-sm text-gray-500 mt-2">Loading chart…</div>
            )}
            {error && (
              <div className="text-sm text-red-500 mt-2">Error: {error}</div>
            )}
          </div>

          {/* MEMBERS chart */}
          <div className="bg-white rounded-xl p-5 shadow-sm">
            <h3 className="text-lg font-semibold mb-4">Members Growth</h3>
            <div
              style={{
                width: "100%",
                height: 250,
                minHeight: 200,
                overflow: "visible",
              }}
            >
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={membersData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <ReTooltip
                    content={(props) => (
                      <CustomChartTooltip
                        {...props}
                        formatter={(v) =>
                          `${numberFormatter.format(v)} members`
                        }
                      />
                    )}
                    wrapperStyle={{ zIndex: 9999, pointerEvents: "auto" }}
                  />
                  <Line
                    type="monotone"
                    dataKey="members"
                    stroke="#10B981"
                    strokeWidth={2}
                    dot={{ r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Recent Activities */}
        <div className="bg-white rounded-xl p-5 shadow-sm mb-10">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Recent Activities</h3>
            <div className="text-sm text-gray-500">
              {recentActivities.length} recent events
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead>
                <tr className="text-gray-500 border-b">
                  <th className="py-3 px-4">Member</th>
                  <th className="py-3 px-4">Activity</th>
                  <th className="py-3 px-4">Date</th>
                </tr>
              </thead>
              <tbody>
                {recentActivities.length === 0 ? (
                  <tr>
                    <td colSpan={3} className="py-6 text-center text-gray-500">
                      No recent activity
                    </td>
                  </tr>
                ) : (
                  recentActivities.map((act, i) => (
                    <tr key={i} className="border-b last:border-b-0">
                      <td className="py-3 px-4">
                        <div className="font-medium">{act.memberName}</div>
                        <div className="text-xs text-gray-400">
                          {act.memberEmail}
                        </div>
                      </td>
                      <td className="py-3 px-4">{act.activity}</td>
                      <td className="py-3 px-4">{act.date.toLocaleString()}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="h-20" />
      </div>
    </div>
  );
}
