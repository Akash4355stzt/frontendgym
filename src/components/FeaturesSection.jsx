// src/components/FeaturesSection.jsx
import React from "react";
import features from "../data/features";
import FeatureCard from "./FeatureCard";

export default function FeaturesSection() {
  return (
    <section className="bg-gray-50 py-14 lg:py-20">
      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12">
        <div className="text-center max-w-4xl mx-auto mb-10">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-gray-900">
            Everything You Need to Run a World-Class Gym
          </h2>
          <p className="text-gray-600 mt-4">
            Powerful features that save time and delight members
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((f) => (
            <FeatureCard
              key={f.id}
              title={f.title}
              description={f.description}
              icon={f.icon}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
