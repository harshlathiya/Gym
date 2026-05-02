"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { PricingCard } from "@/components/ui/PricingCard";

const plans = [
  {
    name: "Basic Access",
    monthlyPrice: "49",
    yearlyPrice: "39",
    features: [
      "Access to gym facilities",
      "Standard equipment usage",
      "Locker room access",
      "Free initial assessment"
    ]
  },
  {
    name: "Elite Performance",
    monthlyPrice: "89",
    yearlyPrice: "75",
    isPopular: true,
    features: [
      "All Basic Access features",
      "Unlimited group classes",
      "1 PT session per month",
      "Access to recovery zone",
      "Advanced body metrics tracking"
    ]
  },
  {
    name: "Ultimate Athlete",
    monthlyPrice: "149",
    yearlyPrice: "129",
    features: [
      "All Elite Performance features",
      "Unlimited PT sessions (4/month)",
      "Custom nutrition plan",
      "Priority class booking",
      "Guest passes (2/month)"
    ]
  }
];

export function Pricing() {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <section id="pricing" className="bg-[#050505] py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="w-8 h-[2px] bg-[var(--color-accent)]" />
            <span className="text-[var(--color-accent)] font-bold tracking-widest uppercase text-sm">Membership</span>
            <div className="w-8 h-[2px] bg-[var(--color-accent)]" />
          </div>
          <h2 className="text-4xl md:text-6xl font-heading font-black uppercase tracking-tighter mb-8">
            Invest in your <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">potential</span>
          </h2>
          
          <div className="flex items-center justify-center gap-4 mt-10">
            <span className={`text-sm font-bold uppercase tracking-widest ${!isYearly ? "text-white" : "text-gray-500"}`}>Monthly</span>
            <button 
              onClick={() => setIsYearly(!isYearly)}
              className="relative w-16 h-8 bg-[var(--color-charcoal)] rounded-full border border-white/20 transition-colors"
            >
              <motion.div 
                animate={{ x: isYearly ? 32 : 4 }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
                className="absolute top-1 left-0 w-6 h-6 bg-[var(--color-accent)] rounded-full shadow-[0_0_10px_rgba(204,255,0,0.5)]"
              />
            </button>
            <span className={`text-sm font-bold uppercase tracking-widest flex items-center gap-2 ${isYearly ? "text-white" : "text-gray-500"}`}>
              Yearly <span className="bg-[var(--color-accent)] text-black text-[10px] px-2 py-0.5 ml-1">Save 20%</span>
            </span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-4 items-center">
          {plans.map((plan, index) => (
            <PricingCard
              key={plan.name}
              index={index}
              name={plan.name}
              price={isYearly ? plan.yearlyPrice : plan.monthlyPrice}
              period="mo"
              features={plan.features}
              isPopular={plan.isPopular}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
