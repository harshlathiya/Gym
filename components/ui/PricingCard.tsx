"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";

interface PricingCardProps {
  name: string;
  price: string;
  period: string;
  features: string[];
  isPopular?: boolean;
  index: number;
}

export function PricingCard({ name, price, period, features, isPopular, index }: PricingCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={`relative flex flex-col p-8 lg:p-10 bg-[var(--color-charcoal)] border transition-all duration-300 ${
        isPopular 
          ? "border-[var(--color-accent)] shadow-[0_0_30px_rgba(204,255,0,0.1)] scale-100 lg:scale-105 z-10" 
          : "border-white/10 hover:border-white/30"
      }`}
    >
      {isPopular && (
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[var(--color-accent)] text-black font-bold text-xs tracking-widest uppercase px-4 py-1">
          Most Popular
        </div>
      )}

      <h3 className="text-2xl font-heading font-bold uppercase mb-2">{name}</h3>
      <div className="flex items-baseline gap-2 mb-8 border-b border-white/10 pb-8">
        <span className="text-5xl font-black tracking-tighter">${price}</span>
        <span className="text-gray-400 font-medium text-sm">/{period}</span>
      </div>

      <ul className="flex-1 space-y-4 mb-8">
        {features.map((feature, i) => (
          <li key={i} className="flex items-start gap-3 text-gray-300 font-medium">
            <Check className={`w-5 h-5 shrink-0 ${isPopular ? "text-[var(--color-accent)]" : "text-white"}`} />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <button 
        className={`w-full py-4 uppercase font-bold tracking-widest text-sm transition-all duration-300 ${
          isPopular
            ? "bg-[var(--color-accent)] text-black hover:bg-white hover:text-black shadow-[0_0_15px_rgba(204,255,0,0.3)] hover:shadow-[0_0_25px_rgba(255,255,255,0.5)]"
            : "border border-white/20 text-white hover:bg-white hover:text-black"
        }`}
      >
        Select Plan
      </button>
    </motion.div>
  );
}
