import { Navbar } from "@/components/ui/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Programs } from "@/components/sections/Programs";
import { Pricing } from "@/components/sections/Pricing";
import { Trainers } from "@/components/sections/Trainers";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Dumbbell } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />
      
      <Hero />
      <Programs />
      <Pricing />
      <Trainers />
      <FinalCTA />
      
      <footer className="bg-black py-12 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2 text-white font-heading font-bold text-xl tracking-tighter">
            <Dumbbell className="text-[var(--color-accent)] w-6 h-6" />
            <span>FORGE<span className="text-[var(--color-accent)]">.</span></span>
          </div>
          
          <div className="text-gray-500 text-sm font-medium">
            © {new Date().getFullYear()} Forge Fitness. All rights reserved.
          </div>
          
          <div className="flex items-center gap-6">
            <a href="#" className="text-gray-500 hover:text-[var(--color-accent)] transition-colors text-sm font-bold uppercase tracking-widest">
              Instagram
            </a>
            <a href="#" className="text-gray-500 hover:text-[var(--color-accent)] transition-colors text-sm font-bold uppercase tracking-widest">
              Twitter
            </a>
            <a href="#" className="text-gray-500 hover:text-[var(--color-accent)] transition-colors text-sm font-bold uppercase tracking-widest">
              Facebook
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
