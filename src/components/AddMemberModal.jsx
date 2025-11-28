// frontend/src/components/AddMemberModal.jsx
import React, { useEffect, useState } from "react";
import { apiCreateMember, apiUpdateMember } from "../api/members";

export default function AddMemberModal({ open, onClose, onCreate, editMember = null }) {
  const isEdit = !!editMember;
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [status, setStatus] = useState("active");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (isEdit) {
      setName(editMember.name || "");
      setEmail(editMember.email || "");
      setPhone(editMember.phone || "");
      setStatus(editMember.status || "active");
      setError("");
    } else if (!open) {
      setName(""); setEmail(""); setPhone(""); setStatus("active"); setError("");
    }
  }, [open, editMember, isEdit]);

  if (!open) return null;

  const submit = async (e) => {
    e?.preventDefault();
    setError("");
    if (!name || !email) return setError("Name and email required");
    setLoading(true);
    try {
      const payload = { name, email, phone, status };
      let res;
      if (isEdit) {
        res = await apiUpdateMember(editMember._id, payload);
      } else {
        res = await apiCreateMember(payload);
      }
      if (!res?.ok) throw new Error(res?.error || res?.message || "Failed");
      const memberData = res.data;
      onCreate && onCreate(memberData);
      onClose();
    } catch (err) {
      console.error("AddMember error", err);
      setError(err.message || "Failed to save");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center p-6 bg-black/30">
      <div className="bg-white rounded-lg w-full max-w-lg p-6 shadow-lg">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">{isEdit ? "Edit Member" : "Add Member"}</h3>
          <button onClick={onClose} className="text-gray-500">✕</button>
        </div>

        <form onSubmit={submit} className="space-y-3">
          <div>
            <label className="text-sm text-gray-700">Name</label>
            <input value={name} onChange={(e) => setName(e.target.value)} className="w-full border rounded px-3 py-2 mt-1" required />
          </div>

          <div>
            <label className="text-sm text-gray-700">Email</label>
            <input value={email} onChange={(e) => setEmail(e.target.value)} className="w-full border rounded px-3 py-2 mt-1" type="email" required />
          </div>

          <div>
            <label className="text-sm text-gray-700">Phone</label>
            <input value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full border rounded px-3 py-2 mt-1" />
          </div>

          <div>
            <label className="text-sm text-gray-700">Status</label>
            <select value={status} onChange={(e) => setStatus(e.target.value)} className="w-full border rounded px-3 py-2 mt-1">
              <option value="active">active</option>
              <option value="inactive">inactive</option>
            </select>
          </div>

          {error && <div className="text-red-500 text-sm">{error}</div>}

          <div className="flex justify-end gap-2">
            <button type="button" onClick={onClose} className="px-4 py-2 rounded border">Cancel</button>
            <button type="submit" disabled={loading} className="px-4 py-2 rounded bg-blue-600 text-white">
              {loading ? (isEdit ? "Saving..." : "Creating...") : (isEdit ? "Save" : "Create")}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
