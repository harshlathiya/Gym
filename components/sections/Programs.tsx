"use client";

import { motion } from "framer-motion";
import { Dumbbell, Activity, HeartPulse, Flame } from "lucide-react";
import { ProgramCard } from "@/components/ui/ProgramCard";

const programs = [
  {
    title: "Strength Training",
    description: "Build muscle mass, increase functional strength, and push your physical limits with our comprehensive weight lifting programs.",
    icon: <Dumbbell className="w-8 h-8" />
  },
  {
    title: "High Intensity (HIIT)",
    description: "Burn calories fast and improve cardiovascular endurance through fast-paced, high-intensity interval workouts.",
    icon: <Flame className="w-8 h-8" />
  },
  {
    title: "Functional Fitness",
    description: "Train your body for real-world activities. Enhance mobility, stability, and everyday performance.",
    icon: <Activity className="w-8 h-8" />
  },
  {
    title: "Cardio & Endurance",
    description: "Boost your stamina and heart health with structured cardio routines designed for all fitness levels.",
    icon: <HeartPulse className="w-8 h-8" />
  }
];

export function Programs() {
  return (
    <section id="programs" className="bg-black py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8"
        >
          <div className="max-w-2xl">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-[2px] bg-[var(--color-accent)]" />
              <span className="text-[var(--color-accent)] font-bold tracking-widest uppercase text-sm">Our Disciplines</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-heading font-black uppercase tracking-tighter">
              Forged Through <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">Fire</span>
            </h2>
          </div>
          <p className="text-gray-400 max-w-md font-medium text-lg border-l-2 border-[var(--color-charcoal)] pl-6">
            We don't do casual. Select a program designed to deliver peak performance and measurable results.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {programs.map((program, index) => (
            <ProgramCard
              key={program.title}
              index={index}
              title={program.title}
              description={program.description}
              icon={program.icon}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
