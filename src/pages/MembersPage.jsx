// frontend/src/pages/MembersPage.jsx
import React, { useEffect, useState } from "react";
import AddMemberModal from "../components/AddMemberModal";
import { apiListMembers, apiDeleteMember } from "../api/members";

/**
 * Responsive Members page
 * - On md+ shows a table (horizontal)
 * - On sm and below shows stacked cards for each member (vertical)
 * - Search works the same for both
 */

export default function MembersPage() {
  const [members, setMembers] = useState([]);
  const [query, setQuery] = useState("");
  const [showAdd, setShowAdd] = useState(false);
  const [editMember, setEditMember] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await apiListMembers();
      if (!res?.ok) throw new Error(res?.error || res?.message || "Failed to load");
      setMembers(res.data || []);
    } catch (err) {
      console.error("Failed to load members:", err);
      setError(err.message || "Failed to load members");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const onCreatedOrUpdated = (m) => {
    setMembers((s) => {
      const idx = s.findIndex((x) => x._id === m._id);
      if (idx >= 0) {
        const copy = [...s];
        copy[idx] = m;
        return copy;
      }
      return [m, ...s];
    });
  };

  const handleDelete = async (member) => {
    if (!confirm(`Delete ${member.name}?`)) return;
    try {
      const res = await apiDeleteMember(member._id);
      if (!res?.ok) throw new Error(res?.error || res?.message || "Delete failed");
      setMembers((s) => s.filter((x) => x._id !== member._id));
    } catch (err) {
      console.error("Delete failed", err);
      alert(err.message || "Delete failed");
    }
  };

  const filtered = members.filter(
    (m) =>
      (m.name || "").toLowerCase().includes(query.toLowerCase()) ||
      (m.email || "").toLowerCase().includes(query.toLowerCase()) ||
      (m.phone || "").toLowerCase().includes(query.toLowerCase())
  );

  const total = members.length;
  const active = members.filter((m) => m.status === "active").length;
  const inactive = total - active;
  const thisMonth = members.length;

  return (
    <div className="px-4 sm:px-6 lg:px-12 py-6">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-3xl sm:text-4xl font-extrabold">Members</h1>
          <p className="text-gray-600 mt-1">Manage your gym members and track their activity</p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => { setEditMember(null); setShowAdd(true); }}
            className="px-4 py-2 rounded-lg bg-blue-600 text-white shadow hover:bg-blue-700 text-sm"
          >
            ➕ Add Member
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-lg p-4 sm:p-6 shadow-sm">
          <div className="text-sm text-gray-500">Total Members</div>
          <div className="text-2xl sm:text-3xl font-bold mt-2">{total}</div>
        </div>
        <div className="bg-white rounded-lg p-4 sm:p-6 shadow-sm">
          <div className="text-sm text-gray-500">Active</div>
          <div className="text-2xl sm:text-3xl font-bold text-green-600 mt-2">{active}</div>
        </div>
        <div className="bg-white rounded-lg p-4 sm:p-6 shadow-sm">
          <div className="text-sm text-gray-500">Inactive</div>
          <div className="text-2xl sm:text-3xl font-bold mt-2">{inactive}</div>
        </div>
        <div className="bg-white rounded-lg p-4 sm:p-6 shadow-sm">
          <div className="text-sm text-gray-500">This Month</div>
          <div className="text-2xl sm:text-3xl font-bold mt-2">{thisMonth}</div>
        </div>
      </div>

      <div className="bg-white rounded-xl p-4 sm:p-6 shadow-sm">
        <div className="mb-4">
          <input
            className="w-full border rounded px-3 py-2 sm:px-4 sm:py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
            placeholder="Search members by name, email or phone..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        {loading ? (
          <div className="py-8 text-center text-gray-500">Loading members…</div>
        ) : error ? (
          <div className="py-8 text-center text-red-500">Error: {error}</div>
        ) : (
          <>
            {/* TABLE FOR md+ */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left">
                <thead className="text-sm text-gray-600 border-t border-b">
                  <tr>
                    <th className="py-4 px-3">Name</th>
                    <th className="py-4 px-3">Email</th>
                    <th className="py-4 px-3">Phone</th>
                    <th className="py-4 px-3">Status</th>
                    <th className="py-4 px-3">Join Date</th>
                    <th className="py-4 px-3">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="py-10 text-center text-gray-500">No members yet.</td>
                    </tr>
                  ) : (
                    filtered.map((m) => (
                      <tr key={m._id || m.id} className="border-b">
                        <td className="py-4 px-3">{m.name}</td>
                        <td className="py-4 px-3">{m.email}</td>
                        <td className="py-4 px-3">{m.phone || "—"}</td>
                        <td className="py-4 px-3">
                          <span className={`inline-block px-3 py-1 rounded-full text-xs ${m.status === "active" ? "bg-blue-50 text-blue-600" : "bg-gray-100 text-gray-600"}`}>
                            {m.status}
                          </span>
                        </td>
                        <td className="py-4 px-3">{m.createdAt ? new Date(m.createdAt).toLocaleDateString() : "-"}</td>
                        <td className="py-4 px-3">
                          <div className="flex gap-2">
                            <button onClick={() => { setEditMember(m); setShowAdd(true); }} className="px-3 py-1 rounded border text-sm">Edit</button>
                            <button onClick={() => handleDelete(m)} className="px-3 py-1 rounded border text-sm text-red-600">Delete</button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* CARD / LIST FOR small screens */}
            <div className="block md:hidden space-y-4">
              {filtered.length === 0 ? (
                <div className="py-6 text-center text-gray-500">No members yet.</div>
              ) : (
                filtered.map((m) => (
                  <div key={m._id || m.id} className="bg-white border rounded-lg p-4 shadow-sm">
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <h3 className="text-base font-semibold truncate">{m.name}</h3>
                          <span className={`ml-2 inline-block px-2 py-0.5 rounded-full text-xs ${m.status === "active" ? "bg-blue-50 text-blue-600" : "bg-gray-100 text-gray-600"}`}>
                            {m.status}
                          </span>
                        </div>
                        <div className="mt-1 text-sm text-gray-600 truncate">{m.email}</div>
                        <div className="mt-1 text-sm text-gray-600">{m.phone || "—"}</div>
                        <div className="mt-2 text-xs text-gray-500">Joined: {m.createdAt ? new Date(m.createdAt).toLocaleDateString() : "-"}</div>
                      </div>

                      <div className="flex flex-col items-end gap-2">
                        <button onClick={() => { setEditMember(m); setShowAdd(true); }} className="px-3 py-1 rounded border text-sm">Edit</button>
                        <button onClick={() => handleDelete(m)} className="px-3 py-1 rounded border text-sm text-red-600">Delete</button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </>
        )}
      </div>

      <AddMemberModal
        open={showAdd}
        editMember={editMember}
        onClose={() => { setShowAdd(false); setEditMember(null); }}
        onCreate={(m) => { onCreatedOrUpdated(m); load(); }}
      />
    </div>
  );
}
