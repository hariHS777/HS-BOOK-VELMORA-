"use client";

import React from "react";
import { motion } from "framer-motion";
import { useAudioSystem } from "@/context/AudioContext";
import { Send, ArrowUp } from "lucide-react";

export default function Footer() {
  const { playHoverTick, playClick } = useAudioSystem();

  const scrollToTop = () => {
    playClick();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-white/5 bg-[#050608]/80 backdrop-blur-md pt-24 pb-12 px-6 overflow-hidden z-10">
      {/* Footer Infinity Wave Animation (SVG) */}
      <div className="absolute inset-x-0 top-0 h-24 overflow-visible pointer-events-none opacity-40">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <motion.path
            d="M 0,20 Q 300,50 600,20 T 1200,20 T 1800,20"
            fill="none"
            stroke="rgba(216, 179, 106, 0.4)"
            strokeWidth="1.5"
            animate={{
              d: [
                "M 0,20 Q 300,50 600,20 T 1200,20 T 1800,20",
                "M 0,20 Q 400,10 700,40 T 1300,10 T 1800,20",
                "M 0,20 Q 300,50 600,20 T 1200,20 T 1800,20"
              ]
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          />
        </svg>
      </div>

      <div className="w-full max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-12 mb-16 relative z-10">
        {/* Left Column: Branding */}
        <div className="flex flex-col gap-4">
          <span className="text-xl tracking-[0.35em] font-serif font-semibold text-[#F5F8FF]">
            VELMORA
          </span>
          <p className="text-xs text-[#F5F8FF]/50 leading-relaxed font-sans font-light tracking-wide max-w-xs">
            Where classic masterpieces meet the quantum vectors of tomorrow. An interactive gallery for the digital aesthete.
          </p>
        </div>

        {/* Center-Left Column: Quick Links */}
        <div>
          <h4 className="text-[10px] tracking-[0.25em] text-[#D8B36A] uppercase font-bold mb-4">
            Navigation
          </h4>
          <ul className="space-y-3 text-xs text-[#F5F8FF]/60 font-sans tracking-wide">
            {["Home", "Collection", "Portals", "Librarian", "Membership"].map((item) => (
              <li key={item}>
                <a
                  href={`#${item.toLowerCase()}`}
                  onMouseEnter={playHoverTick}
                  className="hover:text-[#D8B36A] transition-colors"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Center-Right Column: Curated editions */}
        <div>
          <h4 className="text-[10px] tracking-[0.25em] text-[#D8B36A] uppercase font-bold mb-4">
            Curated Matrix
          </h4>
          <ul className="space-y-3 text-xs text-[#F5F8FF]/60 font-sans tracking-wide">
            {["Frankenstein", "Dracula", "Dorian Gray", "The Great Gatsby"].map((item) => (
              <li key={item}>
                <span className="cursor-default hover:text-[#D8B36A] transition-colors">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right Column: Newsletter */}
        <div className="flex flex-col gap-4">
          <h4 className="text-[10px] tracking-[0.25em] text-[#D8B36A] uppercase font-bold">
            Align Coordinates
          </h4>
          <p className="text-xs text-[#F5F8FF]/50 leading-relaxed font-sans font-light tracking-wide">
            Subscribe to receive luxury print drops and AI Librarian algorithm updates.
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              playClick();
            }}
            className="flex gap-2 bg-black/50 border border-white/10 rounded-full px-4 py-2"
          >
            <input
              type="email"
              placeholder="YOUR SECURE CORRESPONDENCE"
              className="bg-transparent text-[10px] tracking-wider text-[#F5F8FF] focus:outline-none flex-1"
            />
            <button
              type="submit"
              onMouseEnter={playHoverTick}
              className="text-[#D8B36A] hover:text-[#F8E7C5] transition-colors"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>

        {/* Column 5: Contact & Location */}
        <div className="flex flex-col gap-4">
          <h4 className="text-[10px] tracking-[0.25em] text-[#D8B36A] uppercase font-bold">
            Secure Sanctuary
          </h4>
          <div className="space-y-2 text-xs text-[#F5F8FF]/60 font-sans tracking-wide">
            <p className="leading-relaxed text-[11px]">
              📍 <span className="font-semibold text-white">Velmora Bookstore</span><br/>
              12, Brigade Road, Ashok Nagar,<br/>
              Bengaluru, Karnataka 560025
            </p>
            <p className="text-[11px]">
              📧 <a href="mailto:contact@velmora.com" className="hover:text-[#D8B36A] transition-colors">contact@velmora.com</a>
            </p>
            <p className="text-[11px]">
              💬 <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="hover:text-[#D8B36A] transition-colors">WhatsApp: +91 98765 43210</a>
            </p>
            <p className="text-[10px] leading-relaxed text-[#F5F8FF]/40 font-mono">
              🕒 MON – SAT: 10:00 AM – 9:00 PM<br/>
              SUN: CLOSED
            </p>
            
            <a 
              href="https://www.google.com/maps/search/?api=1&query=Velmora+Bookstore+Ashok+Nagar+Bengaluru"
              target="_blank" 
              rel="noopener noreferrer"
              onMouseEnter={playHoverTick}
              className="inline-flex items-center gap-1.5 mt-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 hover:border-[#D8B36A]/50 text-[#D8B36A] hover:text-[#F8E7C5] transition-all duration-300 text-[9px] tracking-wider uppercase font-mono font-bold shadow-[0_0_15px_rgba(216,179,106,0.05)] hover:shadow-[0_0_20px_rgba(216,179,106,0.15)] cursor-pointer"
            >
              🗺️ Google Maps Location
            </a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="w-full max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center border-t border-white/5 pt-8 text-[9px] tracking-[0.2em] text-[#F5F8FF]/30">
        <p></p>
        <button
          onClick={scrollToTop}
          onMouseEnter={playHoverTick}
          className="mt-4 sm:mt-0 flex items-center gap-2 text-[#D8B36A] hover:text-[#F8E7C5] transition-colors uppercase font-bold"
        >
          Return to Apex <ArrowUp className="w-3.5 h-3.5" />
        </button>
      </div>
    </footer>
  );
}
