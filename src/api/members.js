// frontend/src/api/members.js
import api from "../lib/api";

/**
 * member APIs
 * - list
 * - create
 * - update
 * - delete
 */

export async function apiListMembers() {
  const res = await api.get("/members/");
  return res.data; // { ok:true, count, data }
}

export async function apiCreateMember(payload) {
  const res = await api.post("/members/", payload);
  return res.data;
}

export async function apiUpdateMember(id, payload) {
  const res = await api.put(`/members/${id}`, payload);
  return res.data;
}

export async function apiDeleteMember(id) {
  const res = await api.delete(`/members/${id}`);
  return res.data;
}
