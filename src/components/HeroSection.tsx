"use client";

import React, { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAudioSystem } from "@/context/AudioContext";
import { Music, Volume2, VolumeX, Sparkles, Settings, Menu, X as CloseIcon } from "lucide-react";
import VaultButton from "@/components/VaultButton";
import Link from "next/link";

interface HeroSectionProps {
  onExploreClick: () => void;
  onLibrarianClick: () => void;
  onUnlockStore: () => void;
  onOpenSettings: () => void;
}

export default function HeroSection({ onExploreClick, onLibrarianClick, onUnlockStore, onOpenSettings }: HeroSectionProps) {
  const { ambientPlaying, toggleAmbient, playHoverTick, playClick } = useAudioSystem();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // Magnetic Button Effect state
  const exploreBtnRef = useRef<HTMLButtonElement>(null);
  const librarianBtnRef = useRef<HTMLButtonElement>(null);

  const handleMagneticMove = (e: React.MouseEvent<HTMLButtonElement>, ref: React.RefObject<HTMLButtonElement | null>) => {
    const btn = ref.current;
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    
    // Magnetic pull distance
    btn.style.transform = `translate(${x * 0.35}px, ${y * 0.35}px)`;
  };

  const handleMagneticReset = (ref: React.RefObject<HTMLButtonElement | null>) => {
    const btn = ref.current;
    if (btn) {
      btn.style.transform = `translate(0px, 0px)`;
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col justify-between items-center text-center px-6 py-12 z-10">
      {/* Header Navigation */}
      <header className="w-full max-w-7xl flex justify-between items-center py-6">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="text-lg tracking-[0.35em] font-serif font-semibold text-[#F5F8FF] select-none cursor-pointer"
          onMouseEnter={playHoverTick}
        >
          VELMORA <span className="text-[#D8B36A] font-light">| BOOKSTORE</span>
        </motion.div>
        
        {/* Navigation links */}
        <nav className="hidden md:flex gap-4 items-center text-[10px] tracking-[0.25em] text-[#F5F8FF]/80">
          {["HOME", "COLLECTION", "PORTALS", "AUTHORS", "LIBRARIAN", "MEMBERSHIP"].map((item, idx) => (
            item === "AUTHORS" ? (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: idx * 0.1 }}
              >
                <Link
                  href="/authors"
                  className="uiverse-btn px-4 py-2 text-[#D8B36A] font-bold flex items-center gap-1"
                  onMouseEnter={playHoverTick}
                  onClick={playClick}
                >
                  ✨ AUTHORS
                </Link>
              </motion.div>
            ) : (
              <motion.a
                key={item}
                href={`#${item.toLowerCase()}`}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: idx * 0.1 }}
                className="uiverse-btn px-4 py-2 text-[#F5F8FF]/80"
                onMouseEnter={playHoverTick}
                onClick={playClick}
              >
                {item}
              </motion.a>
            )
          ))}
        </nav>

        <div className="flex items-center gap-4">
          {/* Ambient audio toggle */}
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            onClick={() => {
              playClick();
              toggleAmbient();
            }}
            onMouseEnter={playHoverTick}
            className="mute-uiverse-btn"
          >
            <span className="text-[10px] tracking-[0.2em] text-[#F5F8FF]/70 group-hover:text-[#D8B36A]">
              {ambientPlaying ? "AMBIENT ON" : "MUTED"}
            </span>
            <div className="flex gap-[3px] items-center h-4">
              {ambientPlaying ? (
                <>
                  <span className="w-[2px] h-3 bg-[#D8B36A] animate-pulse rounded-full" />
                  <span className="w-[2px] h-2 bg-[#D8B36A] animate-pulse delay-75 rounded-full" />
                  <span className="w-[2px] h-4 bg-[#D8B36A] animate-pulse delay-150 rounded-full" />
                </>
              ) : (
                <VolumeX className="w-3 h-3 text-red-400" />
              )}
            </div>
          </motion.button>

          {/* Settings sanctuary gear button */}
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.1 }}
            onClick={() => {
              playClick();
              onOpenSettings();
            }}
            onMouseEnter={playHoverTick}
            className="p-3 rounded-full border border-white/10 hover:border-[#D8B36A]/50 bg-black/40 text-slate-300 hover:text-[#D8B36A] transition-all duration-300 active:scale-95 cursor-pointer flex items-center justify-center"
            title="Open Settings Sanctuary"
          >
            <Settings className="w-4 h-4" />
          </motion.button>

          {/* Mobile hamburger menu button */}
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.15 }}
            onClick={() => {
              playClick();
              setIsMobileMenuOpen(!isMobileMenuOpen);
            }}
            onMouseEnter={playHoverTick}
            className="md:hidden p-3 rounded-full border border-white/10 hover:border-[#D8B36A]/50 bg-black/40 text-slate-300 hover:text-[#D8B36A] transition-all duration-300 active:scale-95 cursor-pointer flex items-center justify-center"
            title="Toggle Menu"
          >
            {isMobileMenuOpen ? <CloseIcon className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </motion.button>
        </div>
      </header>

      {/* Mobile Drawer Navigation Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute left-0 right-0 top-[90px] mx-6 p-6 rounded-2xl bg-[#08090C]/95 border border-white/5 shadow-2xl backdrop-blur-xl z-50 md:hidden flex flex-col gap-4 text-center"
          >
            {["HOME", "COLLECTION", "PORTALS", "LIBRARIAN", "MEMBERSHIP"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => {
                  playClick();
                  setIsMobileMenuOpen(false);
                }}
                className="text-xs font-semibold font-mono tracking-widest text-[#F5F8FF]/80 hover:text-[#D8B36A] py-2 transition-colors border-b border-white/5 last:border-0"
              >
                {item}
              </a>
            ))}
            <Link
              href="/authors"
              onClick={() => {
                playClick();
                setIsMobileMenuOpen(false);
              }}
              className="text-xs font-bold font-mono tracking-widest text-[#D8B36A] py-2 flex items-center justify-center gap-1.5"
            >
              ✨ AUTHORS
            </Link>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Hero Content */}
      <main className="flex-1 flex flex-col justify-center items-center max-w-4xl select-none">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5 }}
          className="mb-4 flex items-center gap-2 px-3 py-1 rounded-full border border-[#D8B36A]/20 bg-[#D8B36A]/5 text-[#D8B36A] text-[10px] tracking-[0.25em] uppercase"
        >
          <Sparkles className="w-3.5 h-3.5" />
          Awwwards Site of the Day
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.2 }}
          className="text-4xl sm:text-6xl md:text-8xl font-serif tracking-wider leading-[1.1] text-transparent bg-clip-text bg-gradient-to-b from-[#F5F8FF] to-[#D8B36A]/60 glow-text-white"
        >
          Discover Your Next <br />
          <span className="italic font-light text-[#D8B36A]">Masterpiece</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.6 }}
          className="mt-8 text-sm sm:text-lg tracking-[0.3em] font-sans font-light text-[#F5F8FF]/60 max-w-xl"
        >
          AI-POWERED LUXURY READING EXPERIENCE
        </motion.p>

        {/* Action Buttons & Premium Vault Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-10 z-20"
        >
          <VaultButton onClick={onUnlockStore} text="UNLOCK STORE & FAVORITES" subtext="BUY EXCLUSIVE HEIRLOOMS" />
        </motion.div>

        <div className="mt-6 flex flex-col sm:flex-row gap-6 items-center">
          {/* Explore Library Button */}
          <motion.button
            ref={exploreBtnRef}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            onMouseMove={(e) => handleMagneticMove(e, exploreBtnRef)}
            onMouseLeave={() => handleMagneticReset(exploreBtnRef)}
            onMouseEnter={playHoverTick}
            onClick={() => {
              playClick();
              onExploreClick();
            }}
            className="px-8 py-4 rounded-full bg-[#D8B36A] hover:bg-[#F8E7C5] text-[#050608] text-xs font-semibold tracking-[0.2em] shadow-lg shadow-[#D8B36A]/10 transition-all duration-300 active:scale-95 cursor-pointer"
          >
            EXPLORE LIBRARY
          </motion.button>

          {/* AI Librarian Button */}
          <motion.button
            ref={librarianBtnRef}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            onMouseMove={(e) => handleMagneticMove(e, librarianBtnRef)}
            onMouseLeave={() => handleMagneticReset(librarianBtnRef)}
            onMouseEnter={playHoverTick}
            onClick={() => {
              playClick();
              onLibrarianClick();
            }}
            className="librarian-uiverse-btn"
          >
            <span className="icon-1">✦</span>
            <span className="icon-2">★</span>
            <span className="icon-3">✦</span>
            MEET AI LIBRARIAN
          </motion.button>
        </div>
      </main>

      {/* Hero Footer */}
      <footer className="w-full flex justify-between items-center text-[10px] tracking-[0.2em] text-[#F5F8FF]/40 max-w-7xl">
        <p>© 2026 VELMORA. ALL RIGHTS RESERVED.</p>
        <p className="hidden sm:block">SCROLL TO BEGIN YOUR JOURNEY</p>
        <p></p>
      </footer>
    </div>
  );
}
