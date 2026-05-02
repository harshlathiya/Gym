"use client";

import { motion } from "framer-motion";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.8 },
  },
};

export function Hero() {
  return (
    <section className="relative h-screen min-h-[600px] flex flex-col items-center justify-center overflow-hidden bg-black pt-20">
      {/* Background Effects */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/80 to-black z-10" />
        <motion.div 
          animate={{ 
            scale: [1, 1.1, 1],
            opacity: [0.3, 0.5, 0.3] 
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] max-w-[800px] max-h-[800px] bg-[var(--color-accent)]/10 blur-[120px] rounded-full"
        />
        {/* Placeholder for gym background image. In a real app, use next/image with a high-quality gym photo */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-30 grayscale"
          style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop")' }}
        />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-20 text-center px-6 max-w-5xl mx-auto flex flex-col items-center"
      >
        <motion.div variants={itemVariants} className="mb-4">
          <span className="text-[var(--color-accent)] font-bold tracking-[0.2em] uppercase text-sm md:text-base">
            No excuses. Just execution.
          </span>
        </motion.div>
        
        <motion.h1 
          variants={itemVariants}
          className="font-heading text-5xl md:text-7xl lg:text-8xl font-black uppercase tracking-tighter leading-[0.9] mb-6 text-white"
        >
          Build <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40">Strength</span>.<br />
          Defy <span className="text-transparent bg-clip-text bg-gradient-to-b from-[var(--color-accent)] to-[var(--color-accent-hover)]">Limits</span>.
        </motion.h1>

        <motion.p 
          variants={itemVariants}
          className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-medium"
        >
          Train with experts and see real results. Join a community built for performance and absolute dedication.
        </motion.p>

        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4">
          <button className="bg-[var(--color-accent)] text-black px-10 py-4 rounded-none font-bold text-sm tracking-widest hover:bg-white hover:text-black transition-all duration-300 shadow-[0_0_20px_rgba(204,255,0,0.4)] hover:shadow-[0_0_30px_rgba(255,255,255,0.6)] uppercase">
            Start Your Transformation
          </button>
          <button className="border border-white/20 text-white bg-white/5 backdrop-blur-sm px-10 py-4 rounded-none font-bold text-sm tracking-widest hover:bg-white/10 transition-colors uppercase">
            View Programs
          </button>
        </motion.div>
      </motion.div>
      
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20"
      >
        <span className="text-xs text-gray-500 uppercase tracking-widest font-bold">Scroll</span>
        <motion.div 
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-[1px] h-12 bg-gradient-to-b from-[var(--color-accent)] to-transparent"
        />
      </motion.div>
    </section>
  );
}
