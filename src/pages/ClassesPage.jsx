// src/pages/ClassesPage.jsx
import React, { useMemo, useState } from "react";

/**
 * ClassesPage (responsive)
 * - Mobile-first layout
 * - Cards stack on small screens, grid on md+
 * - Table view appears only on md+ screens
 * - Modal is responsive and centered on larger screens
 */

export default function ClassesPage() {
  const initial = [
    {
      id: "class_yoga_flow",
      title: "Yoga Flow",
      instructor: "Asha Patel",
      time: "10:00 AM",
      durationMin: 50,
      capacity: 20,
      attendance: 5,
      level: "Beginner",
      active: true,
      room: "Studio A",
      iconKey: "yoga",
    },
    {
      id: "class_hiit_training",
      title: "HIIT Training",
      instructor: "Raj Singh",
      time: "11:30 AM",
      durationMin: 45,
      capacity: 15,
      attendance: 12,
      level: "Intermediate",
      active: true,
      room: "Studio B",
      iconKey: "hiit",
    },
    {
      id: "class_strength",
      title: "Strength & Conditioning",
      instructor: "Maya Rao",
      time: "2:00 PM",
      durationMin: 60,
      capacity: 20,
      attendance: 8,
      level: "Advanced",
      active: false,
      room: "Gym Floor",
      iconKey: "strength",
    },
  ];

  const [classes, setClasses] = useState(initial);
  const [query, setQuery] = useState("");
  const [filterLevel, setFilterLevel] = useState("all"); // all | Beginner | Intermediate | Advanced
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const blankForm = {
    id: "",
    title: "",
    instructor: "",
    time: "",
    durationMin: 45,
    capacity: 20,
    attendance: 0,
    level: "Beginner",
    active: true,
    room: "",
    iconKey: "yoga",
  };
  const [form, setForm] = useState(blankForm);

  // Derived stats
  const totalClasses = classes.length;
  const activeCount = classes.filter((c) => c.active).length;
  const totalCapacity = classes.reduce((s, c) => s + (Number(c.capacity) || 0), 0);
  const totalAttendance = classes.reduce((s, c) => s + (Number(c.attendance) || 0), 0);

  const filtered = useMemo(() => {
    const q = (query || "").trim().toLowerCase();
    return classes.filter((c) => {
      if (filterLevel !== "all" && c.level !== filterLevel) return false;
      if (!q) return true;
      return (
        c.title.toLowerCase().includes(q) ||
        (c.instructor || "").toLowerCase().includes(q) ||
        (c.room || "").toLowerCase().includes(q)
      );
    });
  }, [classes, query, filterLevel]);

  // Simple icons
  function renderIcon(key, size = 44) {
    const stroke = Math.max(1, Math.round(size * 0.06));
    if (key === "yoga") {
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" aria-hidden>
          <rect width="48" height="48" rx="10" fill="#F0FBFA" />
          <circle cx="24" cy="18" r="4" fill="#06B6D4" />
          <path d="M16 34c3-6 10-9 16-6" stroke="#0891B2" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      );
    }
    if (key === "hiit") {
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" aria-hidden>
          <rect width="48" height="48" rx="10" fill="#F8F1FF" />
          <path d="M18 12 L30 12 L20 36 L32 36 L22 60" transform="scale(.7) translate(6,4)" fill="#FDE68A" stroke="#F59E0B" strokeWidth={Math.max(1, stroke / 1.6)} />
          <path d="M16 30 L32 30" stroke="#7C3AED" strokeWidth={stroke} strokeLinecap="round" />
        </svg>
      );
    }
    // default strength
    return (
      <svg width={size} height={size} viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" aria-hidden>
        <rect width="48" height="48" rx="10" fill="#FFF7ED" />
        <rect x="12" y="14" width="24" height="8" rx="2" fill="#FB923C" />
        <rect x="10" y="28" width="6" height="6" rx="1" fill="#FB923C" />
        <rect x="32" y="28" width="6" height="6" rx="1" fill="#FB923C" />
      </svg>
    );
  }

  // Open add modal
  const openAdd = () => {
    setEditingId(null);
    setForm(blankForm);
    setShowModal(true);
  };

  // Open edit modal
  const openEdit = (c) => {
    setEditingId(c.id);
    setForm({ ...c });
    setShowModal(true);
  };

  const handleDelete = (id) => {
    if (!confirm("Delete this class?")) return;
    setClasses((s) => s.filter((c) => c.id !== id));
  };

  const submitForm = (e) => {
    e.preventDefault();
    if (!form.title.trim()) {
      alert("Class title required");
      return;
    }
    const newClass = {
      ...form,
      id: form.id || `class_${form.title.toLowerCase().replace(/\s+/g, "_")}_${Date.now()}`,
      capacity: Number(form.capacity || 0),
      attendance: Number(form.attendance || 0),
      durationMin: Number(form.durationMin || 0),
    };

    if (editingId) {
      setClasses((s) => s.map((c) => (c.id === editingId ? newClass : c)));
    } else {
      setClasses((s) => [newClass, ...s]);
    }
    setShowModal(false);
  };

  // Quick toggle active
  const toggleActive = (id) => {
    setClasses((s) => s.map((c) => (c.id === id ? { ...c, active: !c.active } : c)));
  };

  return (
    <div className="w-full bg-gray-50 min-h-screen">
      <div className="px-4 sm:px-6 md:px-8 lg:px-12 py-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6">
          <div className="w-full md:flex-1">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold">Classes</h1>
            <p className="text-gray-600 mt-2">Create, schedule and manage classes. Track attendance, capacity and instructors.</p>
          </div>

          <div className="w-full md:w-auto flex justify-start md:justify-end">
            <button onClick={openAdd} className="px-4 py-2 rounded-2xl bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-md text-sm">
              + Add Class
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-sm ring-1 ring-gray-100">
            <div className="text-sm text-gray-500">Total classes</div>
            <div className="mt-2 text-2xl font-bold">{totalClasses}</div>
          </div>
          <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-sm ring-1 ring-gray-100">
            <div className="text-sm text-gray-500">Active</div>
            <div className="mt-2 text-2xl font-bold text-green-600">{activeCount}</div>
          </div>
          <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-sm ring-1 ring-gray-100">
            <div className="text-sm text-gray-500">Capacity (total)</div>
            <div className="mt-2 text-2xl font-bold">{totalCapacity}</div>
          </div>
          <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-sm ring-1 ring-gray-100">
            <div className="text-sm text-gray-500">Total attendance</div>
            <div className="mt-2 text-2xl font-bold">{totalAttendance}</div>
          </div>
        </div>

        {/* Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div className="w-full sm:w-auto flex flex-wrap items-center gap-3">
            <div className="relative w-full sm:w-64">
              <span className="absolute inset-y-0 left-3 flex items-center text-gray-400">🔎</span>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by title, instructor, room..."
                className="pl-10 pr-4 py-2 border rounded-2xl w-full text-sm"
              />
            </div>

            <select value={filterLevel} onChange={(e) => setFilterLevel(e.target.value)} className="px-3 py-2 border rounded-2xl text-sm">
              <option value="all">All levels</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
          </div>

          <div className="text-sm text-gray-500">Showing <strong>{filtered.length}</strong> of <strong>{totalClasses}</strong></div>
        </div>

        {/* Grid of class cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mb-8">
          {filtered.length === 0 && (
            <div className="col-span-full text-center text-gray-500 py-10 bg-white rounded-2xl shadow-sm ring-1 ring-gray-100">
              No classes found. Add a class to get started.
            </div>
          )}

          {filtered.map((c) => (
            <article key={c.id} className="p-4 sm:p-6 rounded-2xl shadow-md bg-white ring-1 ring-gray-100 flex flex-col">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3 min-w-0">
                  <div className="w-12 h-12 flex items-center justify-center">{renderIcon(c.iconKey, 44)}</div>
                  <div className="min-w-0">
                    <h3 className="text-lg font-semibold text-gray-900 truncate">{c.title}</h3>
                    <div className="text-sm text-gray-500 mt-1 truncate">
                      {c.instructor} • {c.room}
                    </div>
                    <div className="text-xs text-gray-400 mt-1">{c.time} • {c.durationMin} min • {c.level}</div>
                  </div>
                </div>

                <div className="flex flex-col items-end gap-2">
                  <button onClick={() => openEdit(c)} className="px-3 py-1 rounded-md border text-sm hover:bg-gray-50">Edit</button>
                  <button onClick={() => handleDelete(c.id)} className="px-3 py-1 rounded-md border text-sm text-red-600 hover:bg-red-50">Delete</button>
                </div>
              </div>

              <div className="mt-3 text-sm text-gray-700 flex-1">
                <div className="flex items-center justify-between">
                  <div><strong>{c.attendance}</strong> / {c.capacity} attending</div>
                  <div>
                    <span className={`px-3 py-1 rounded-full text-xs ${c.active ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-600"}`}>
                      {c.active ? "Active" : "Inactive"}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between text-sm text-gray-400">
                <div className="truncate">ID: {c.id.replace(/^class_/, "")}</div>
                <div>
                  <button onClick={() => toggleActive(c.id)} className="px-3 py-1 rounded-md border text-sm">Toggle Active</button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Table view (hidden on small screens) */}
        <div className="hidden md:block bg-white rounded-2xl shadow-sm ring-1 ring-gray-100 p-4 mb-12">
          <div className="text-lg font-semibold mb-3">All classes</div>
          <div className="overflow-auto">
            <table className="min-w-full text-left">
              <thead>
                <tr className="text-sm text-gray-500 uppercase">
                  <th className="py-3 px-4">Name</th>
                  <th className="py-3 px-4">Instructor</th>
                  <th className="py-3 px-4">Time</th>
                  <th className="py-3 px-4">Capacity</th>
                  <th className="py-3 px-4">Attendance</th>
                  <th className="py-3 px-4">Level</th>
                  <th className="py-3 px-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((c) => (
                  <tr key={c.id} className="border-t">
                    <td className="py-4 px-4 flex items-center gap-3">
                      <div className="w-10 h-10 rounded-md bg-blue-50 flex items-center justify-center">{renderIcon(c.iconKey, 34)}</div>
                      <div>
                        <div className="font-medium">{c.title}</div>
                        <div className="text-xs text-gray-400">{c.room}</div>
                      </div>
                    </td>
                    <td className="py-4 px-4">{c.instructor}</td>
                    <td className="py-4 px-4">{c.time}</td>
                    <td className="py-4 px-4">{c.capacity}</td>
                    <td className="py-4 px-4">{c.attendance}</td>
                    <td className="py-4 px-4">{c.level}</td>
                    <td className="py-4 px-4">
                      <div className="flex gap-2">
                        <button onClick={() => openEdit(c)} className="px-3 py-1 rounded-md border text-sm">Edit</button>
                        <button onClick={() => handleDelete(c.id)} className="px-3 py-1 rounded-md border text-sm text-red-600">Delete</button>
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
              <h3 className="text-lg font-semibold">{editingId ? "Edit Class" : "Add Class"}</h3>
              <button type="button" onClick={() => setShowModal(false)} className="text-gray-500 hover:text-gray-700">✕</button>
            </div>

            <div className="mt-4 space-y-3">
              <div>
                <label className="text-sm font-medium">Title</label>
                <input value={form.title} onChange={(e) => setForm((s) => ({ ...s, title: e.target.value }))} className="w-full mt-1 px-3 py-2 border rounded-lg" required />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-sm font-medium">Instructor</label>
                  <input value={form.instructor} onChange={(e) => setForm((s) => ({ ...s, instructor: e.target.value }))} className="w-full mt-1 px-3 py-2 border rounded-lg" />
                </div>
                <div>
                  <label className="text-sm font-medium">Time</label>
                  <input value={form.time} onChange={(e) => setForm((s) => ({ ...s, time: e.target.value }))} className="w-full mt-1 px-3 py-2 border rounded-lg" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="text-sm font-medium">Duration (min)</label>
                  <input type="number" value={form.durationMin} onChange={(e) => setForm((s) => ({ ...s, durationMin: e.target.value }))} className="w-full mt-1 px-3 py-2 border rounded-lg" />
                </div>
                <div>
                  <label className="text-sm font-medium">Capacity</label>
                  <input type="number" value={form.capacity} onChange={(e) => setForm((s) => ({ ...s, capacity: e.target.value }))} className="w-full mt-1 px-3 py-2 border rounded-lg" />
                </div>
                <div>
                  <label className="text-sm font-medium">Attendance</label>
                  <input type="number" value={form.attendance} onChange={(e) => setForm((s) => ({ ...s, attendance: e.target.value }))} className="w-full mt-1 px-3 py-2 border rounded-lg" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center">
                <div>
                  <label className="text-sm font-medium">Level</label>
                  <select value={form.level} onChange={(e) => setForm((s) => ({ ...s, level: e.target.value }))} className="w-full mt-1 px-3 py-2 border rounded-lg">
                    <option>Beginner</option>
                    <option>Intermediate</option>
                    <option>Advanced</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium">Room</label>
                  <input value={form.room} onChange={(e) => setForm((s) => ({ ...s, room: e.target.value }))} className="w-full mt-1 px-3 py-2 border rounded-lg" />
                </div>
              </div>

              <div className="flex items-center gap-3">
                <label className="flex items-center gap-2">
                  <input type="checkbox" checked={!!form.active} onChange={(e) => setForm((s) => ({ ...s, active: e.target.checked }))} />
                  <span className="text-sm">Active</span>
                </label>

                <div className="ml-auto">
                  <label className="text-sm font-medium mr-2">Icon</label>
                  <select value={form.iconKey} onChange={(e) => setForm((s) => ({ ...s, iconKey: e.target.value }))} className="px-3 py-2 border rounded-lg">
                    <option value="yoga">Yoga</option>
                    <option value="hiit">HIIT</option>
                    <option value="strength">Strength</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-end gap-3">
              <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 rounded-2xl border">
                Cancel
              </button>
              <button type="submit" className="px-4 py-2 rounded-2xl bg-gradient-to-r from-blue-500 to-blue-600 text-white">
                {editingId ? "Save changes" : "Create Class"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
