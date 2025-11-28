// src/data/pricing.js
const pricingPlans = [
  {
    id: "starter",
    title: "Starter",
    subtitle: "Perfect for small studios",
    price: 49,
    billing: "month",
    features: [
      "Up to 100 members",
      "Basic analytics",
      "Class scheduling",
      "Member check-ins",
      "Email support",
    ],
    popular: false,
  },
  {
    id: "professional",
    title: "Professional",
    subtitle: "For growing gyms",
    price: 149,
    billing: "month",
    features: [
      "Up to 500 members",
      "Advanced analytics",
      "AI insights",
      "Workflow automation",
      "Priority support",
      "White-label branding",
    ],
    popular: true,
  },
  {
    id: "enterprise",
    title: "Enterprise",
    subtitle: "For large facilities",
    price: 399,
    billing: "month",
    features: [
      "Unlimited members",
      "Custom integrations",
      "Dedicated account manager",
      "SSO & SAML",
      "Custom domain",
      "API access",
    ],
    popular: false,
  },
];

export default pricingPlans;
