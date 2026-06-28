"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Lock, ArrowRight, ShieldCheck, Key } from "lucide-react";
import confetti from "canvas-confetti";

interface VaultButtonProps {
  onClick?: () => void;
  text?: string;
  subtext?: string;
  className?: string;
}

export default function VaultButton({
  onClick,
  text = "UNLOCK COLLECTION",
  subtext = "SECURE VAULT ACCESS",
  className = "",
}: VaultButtonProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isUnlocked, setIsUnlocked] = useState(false);

  // Generate deterministic gold particle offsets for cinematic hover burst
  const particles = [
    { x: -40, y: -25, scale: 0.8, delay: 0.0 },
    { x: 35, y: -30, scale: 1.2, delay: 0.1 },
    { x: -50, y: 15, scale: 0.6, delay: 0.05 },
    { x: 55, y: 20, scale: 0.9, delay: 0.15 },
    { x: 0, y: -40, scale: 1.0, delay: 0.08 },
    { x: -25, y: 35, scale: 0.7, delay: 0.12 },
    { x: 30, y: 35, scale: 1.1, delay: 0.18 },
  ];

  const handleVaultClick = () => {
    setIsUnlocked(true);
    
    // Trigger luxury gold confetti reveal
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.7 },
      colors: ["#D8B36A", "#F8E7C5", "#FFFFFF", "#B58D3D"],
    });

    if (onClick) {
      setTimeout(() => onClick(), 400);
    }
  };

  return (
    <div className={`relative inline-flex flex-col items-center select-none ${className}`}>
      {/* Outer ambient glow field */}
      <div
        className={`absolute -inset-4 rounded-3xl opacity-0 transition-all duration-700 blur-2xl pointer-events-none ${
          isHovered ? "opacity-60 bg-gradient-to-r from-[#D8B36A]/30 via-[#F8E7C5]/40 to-[#D8B36A]/30" : ""
        }`}
      />

      {/* Floating Gold Particles on Hover */}
      <AnimatePresence>
        {isHovered && (
          <div className="absolute inset-0 pointer-events-none z-20 flex items-center justify-center">
            {particles.map((p, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 0, y: 0, scale: 0 }}
                animate={{
                  opacity: [0, 1, 0],
                  x: p.x,
                  y: p.y,
                  scale: p.scale,
                }}
                exit={{ opacity: 0, scale: 0 }}
                transition={{
                  duration: 1.2,
                  repeat: Infinity,
                  delay: p.delay,
                  ease: "easeOut",
                }}
                className="absolute w-1.5 h-1.5 rounded-full bg-[#F8E7C5] shadow-[0_0_8px_#D8B36A]"
              />
            ))}
          </div>
        )}
      </AnimatePresence>

      {/* Main Glassmorphic Vault Button */}
      <motion.button
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={handleVaultClick}
        whileHover={{ y: -4, scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        transition={{ type: "spring", stiffness: 400, damping: 25 }}
        className="relative group rounded-2xl p-[1.5px] overflow-hidden cursor-pointer shadow-[0_10px_30px_rgba(0,0,0,0.8)]"
      >
        {/* Traveling Gold Border Light Engine */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#D8B36A]/20 to-transparent opacity-40 group-hover:opacity-100 transition-opacity duration-500" />
        
        {/* Animated spinning conic beam on hover */}
        <div
          className={`absolute -inset-full bg-[conic-gradient(from_0deg,transparent_0_300deg,#F8E7C5_360deg)] opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${
            isHovered ? "animate-[spin_3s_linear_infinite]" : ""
          }`}
        />

        {/* Inner Matte Background & Content Container */}
        <div className="relative px-8 py-5 rounded-[15px] bg-[#08090C]/95 group-hover:bg-gradient-to-br group-hover:from-[#14120C] group-hover:via-[#1A160E] group-hover:to-[#08090C] backdrop-blur-xl transition-all duration-500 flex items-center justify-between gap-6 overflow-hidden min-w-[280px] md:min-w-[320px] border border-white/5 group-hover:border-[#D8B36A]/40">
          
          {/* Moving Shine Sweep Effect across the button */}
          <div
            className="absolute inset-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/10 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-[300%] transition-transform duration-1000 ease-out pointer-events-none"
          />

          {/* Left Icon / Vault Lock Mechanism */}
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-[#D8B36A]/10 to-[#D8B36A]/20 border border-[#D8B36A]/40 group-hover:border-[#F8E7C5] group-hover:shadow-[0_0_15px_rgba(216,179,106,0.3)] transition-all duration-300">
            <AnimatePresence mode="wait">
              {isUnlocked ? (
                <motion.div
                  key="unlocked"
                  initial={{ rotate: -90, scale: 0 }}
                  animate={{ rotate: 0, scale: 1 }}
                  transition={{ type: "spring" }}
                >
                  <Sparkles className="w-5 h-5 text-[#F8E7C5] animate-spin" style={{ animationDuration: "6s" }} />
                </motion.div>
              ) : (
                <motion.div
                  key="locked"
                  initial={{ scale: 1 }}
                  animate={{ scale: isHovered ? 1.1 : 1 }}
                  transition={{ duration: 0.2 }}
                >
                  <Key className="w-5 h-5 text-[#D8B36A] group-hover:text-[#F8E7C5] transition-colors" />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Center Typography (Serif + Modern Sans) */}
          <div className="flex flex-col items-start flex-1 text-left">
            <span className="text-[9px] font-mono tracking-[0.3em] text-[#D8B36A] uppercase font-semibold block transition-colors group-hover:text-[#F8E7C5]">
              {subtext}
            </span>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="font-serif text-base md:text-lg tracking-wider text-white font-medium group-hover:text-[#F8E7C5] transition-colors">
                {text}
              </span>
            </div>
          </div>

          {/* Right Action Arrow / Indicator */}
          <div className="w-8 h-8 rounded-full bg-white/[0.03] group-hover:bg-[#D8B36A] flex items-center justify-center transition-all duration-300 transform group-hover:translate-x-1">
            <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-black transition-colors" />
          </div>

        </div>
      </motion.button>

      {/* Subtle footer trust seal */}
      <div className="flex items-center gap-1.5 mt-3 opacity-60 group-hover:opacity-90 transition-opacity">
        <ShieldCheck className="w-3 h-3 text-[#D8B36A]" />
        <span className="text-[9px] font-mono tracking-widest text-slate-400 uppercase">
          Encrypted Starlight Transaction
        </span>
      </div>
    </div>
  );
}
