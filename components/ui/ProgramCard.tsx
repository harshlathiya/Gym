"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface ProgramCardProps {
  title: string;
  description: string;
  icon: ReactNode;
  index: number;
}

export function ProgramCard({ title, description, icon, index }: ProgramCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -5 }}
      className="group relative bg-[var(--color-charcoal)] border border-white/5 p-8 flex flex-col transition-all duration-300 hover:border-[var(--color-accent)]/30 hover:bg-[var(--color-charcoal)]/80"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-accent)]/0 to-[var(--color-accent)]/0 group-hover:from-[var(--color-accent)]/5 group-hover:to-transparent transition-all duration-500" />
      
      <div className="relative z-10 flex-1">
        <div className="w-14 h-14 mb-6 text-[var(--color-accent)] flex items-center justify-center bg-black/50 border border-white/10 group-hover:border-[var(--color-accent)]/50 group-hover:scale-110 transition-all duration-300">
          {icon}
        </div>
        
        <h3 className="text-2xl font-heading font-bold mb-4 tracking-tight uppercase group-hover:text-[var(--color-accent)] transition-colors">
          {title}
        </h3>
        
        <p className="text-gray-400 font-sans leading-relaxed mb-8">
          {description}
        </p>
      </div>

      <div className="relative z-10 mt-auto flex items-center text-sm font-bold tracking-widest uppercase text-white group-hover:text-[var(--color-accent)] transition-colors cursor-pointer w-fit">
        Explore Program
        <motion.span 
          className="ml-2 inline-block"
          initial={{ x: 0 }}
          whileHover={{ x: 5 }}
        >
          →
        </motion.span>
      </div>
    </motion.div>
  );
}
