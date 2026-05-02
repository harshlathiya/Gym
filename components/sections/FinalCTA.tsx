"use client";

import { motion } from "framer-motion";

export function FinalCTA() {
  return (
    <section className="relative py-32 bg-[var(--color-accent)] overflow-hidden">
      {/* Background Graphic */}
      <div className="absolute inset-0 z-0 opacity-10 flex items-center justify-center pointer-events-none">
        <h2 className="text-[15rem] md:text-[25rem] font-heading font-black text-black whitespace-nowrap select-none">
          FORGE.
        </h2>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center text-black">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-5xl md:text-7xl font-heading font-black uppercase tracking-tighter mb-6 leading-tight">
            Your transformation starts today.
          </h2>
          <p className="text-xl md:text-2xl font-bold mb-10 opacity-80">
            Stop waiting. Start working. Join the elite.
          </p>
          
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-black text-white px-12 py-5 text-lg font-bold tracking-widest uppercase hover:bg-gray-900 transition-colors shadow-2xl"
          >
            Claim Your Spot
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
