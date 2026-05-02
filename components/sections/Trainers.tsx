"use client";

import { motion } from "framer-motion";

const trainers = [
  {
    name: "Marcus Thorne",
    role: "Head Strength Coach",
    image: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?q=80&w=1974&auto=format&fit=crop",
    specialty: "Powerlifting & Hypertrophy"
  },
  {
    name: "Elena Rostova",
    role: "Performance Specialist",
    image: "https://images.unsplash.com/photo-1594381898411-846e7d193883?q=80&w=1974&auto=format&fit=crop",
    specialty: "HIIT & Conditioning"
  },
  {
    name: "David Chen",
    role: "Functional Mobility",
    image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=2070&auto=format&fit=crop",
    specialty: "Kinesiology & Rehab"
  }
];

export function Trainers() {
  return (
    <section id="trainers" className="bg-black py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 md:mb-24 flex flex-col items-center text-center"
        >
          <div className="flex items-center gap-4 mb-6">
            <span className="text-[var(--color-accent)] font-bold tracking-widest uppercase text-sm">Elite Staff</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-heading font-black uppercase tracking-tighter">
            Train with the <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-accent)] to-white">Best</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {trainers.map((trainer, index) => (
            <motion.div
              key={trainer.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="group relative overflow-hidden bg-[var(--color-charcoal)] aspect-[3/4]"
            >
              <div 
                className="absolute inset-0 bg-cover bg-center grayscale opacity-80 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                style={{ backgroundImage: `url("${trainer.image}")` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />
              
              <div className="absolute bottom-0 left-0 p-8 w-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <div className="w-10 h-1 bg-[var(--color-accent)] mb-4" />
                <h3 className="text-2xl font-heading font-bold uppercase mb-1">{trainer.name}</h3>
                <p className="text-[var(--color-accent)] font-bold uppercase tracking-widest text-xs mb-2">
                  {trainer.role}
                </p>
                <p className="text-gray-400 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                  {trainer.specialty}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
