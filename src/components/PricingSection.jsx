// src/components/PricingSection.jsx
import React from "react";
import pricingPlans from "../data/pricing";
import PricingCard from "./PricingCard";

export default function PricingSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900">
            Simple, Transparent Pricing
          </h2>
          <p className="text-gray-600 mt-3 text-base md:text-lg">
            Choose the perfect plan for your gym
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 items-stretch">
          {pricingPlans.map((plan) => (
            <PricingCard key={plan.id} plan={plan} />
          ))}
        </div>
      </div>
    </section>
  );
}
