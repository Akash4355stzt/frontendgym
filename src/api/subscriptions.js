// frontend/src/api/subscriptions.js
import api from "../lib/api";

/**
 * Create subscription (memberId OR email may be provided)
 * payload: { memberId?, email?, name, price, currency, frequency, paymentMethod, startDate }
 */
export async function apiCreateSubscription(payload) {
  const res = await api.post("/subscriptions", payload);
  return res.data;
}

/** list subscriptions for organization */
export async function apiListOrgSubscriptions() {
  const res = await api.get("/subscriptions/org");
  return res.data;
}

/** list subscriptions by member id */
export async function apiSubscriptionsByMember(memberId) {
  const res = await api.get(`/subscriptions/member/${memberId}`);
  return res.data;
}

/** get single subscription */
export async function apiGetSubscription(subscriptionId) {
  const res = await api.get(`/subscriptions/${subscriptionId}`);
  return res.data;
}
