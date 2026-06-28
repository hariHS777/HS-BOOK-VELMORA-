"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAudioSystem } from "@/context/AudioContext";
import { Sparkles, Swords, Compass, Ghost, ShieldAlert, Cpu, Brain, DollarSign, Hourglass, Zap, BookOpen, ArrowRight } from "lucide-react";
import { booksData, Book } from "@/data/books";

interface Genre {
  name: string;
  color: string;
  glow: string;
  icon: any;
  quote: string;
}

const genres: Genre[] = [
  { name: "Sci-Fi", color: "from-[#00f0ff] to-[#004b50]", glow: "rgba(0, 240, 255, 0.4)", icon: Cpu, quote: "Explore the horizons of simulated realities." },
  { name: "Fantasy", color: "from-[#d8b36a] to-[#503b10]", glow: "rgba(216, 179, 106, 0.4)", icon: Swords, quote: "Unleash ancient magic and forgotten realms." },
  { name: "Mystery", color: "from-[#a855f7] to-[#3b0764]", glow: "rgba(168, 85, 247, 0.4)", icon: Ghost, quote: "Decipher the shadows and hidden truths." },
  { name: "Romance", color: "from-[#ec4899] to-[#500724]", glow: "rgba(236, 72, 153, 0.4)", icon: Sparkles, quote: "Feel the magnetic pulls of human connection." },
  { name: "History", color: "from-[#eab308] to-[#451a03]", glow: "rgba(234, 179, 8, 0.4)", icon: Hourglass, quote: "Walk the corridors of linear time." },
  { name: "Technology", color: "from-[#3b82f6] to-[#1e3a8a]", glow: "rgba(59, 130, 246, 0.4)", icon: Zap, quote: "Architecting code systems of tomorrow." },
  { name: "Business", color: "from-[#10b981] to-[#064e3b]", glow: "rgba(16, 185, 129, 0.4)", icon: DollarSign, quote: "Master the flows of global capital." },
  { name: "AI", color: "from-[#f5f8ff] to-[#3b82f6]", glow: "rgba(245, 248, 255, 0.5)", icon: Brain, quote: "Evolving consciousness beyond biology." }
];

interface GenresPortalProps {
  onSelectBook?: (book: Book) => void;
}

export default function GenresPortal({ onSelectBook }: GenresPortalProps) {
  const { playHoverTick, playClick } = useAudioSystem();
  const [selectedGenre, setSelectedGenre] = useState<Genre>(genres[0]);
  const [hoverGenre, setHoverGenre] = useState<Genre | null>(null);

  const displayGenre = hoverGenre || selectedGenre;

  // Filter books matching the selected or hovered genre
  const matchingBooks = booksData.filter(b => b.genre.toLowerCase() === displayGenre.name.toLowerCase());

  return (
    <section id="portals" className="relative min-h-screen py-24 flex flex-col justify-center items-center px-6 overflow-hidden z-10">
      {/* Background radial gradient representing portal energy bleed */}
      <div 
        className="absolute w-[600px] h-[600px] rounded-full opacity-15 blur-[120px] pointer-events-none transition-all duration-1000"
        style={{
          background: `radial-gradient(circle, ${displayGenre.glow} 0%, transparent 70%)`,
          top: "40%",
          left: "50%",
          transform: "translate(-50%, -50%)"
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="text-center mb-16"
      >
        <div className="inline-flex items-center gap-2 bg-white/5 border border-[#D8B36A]/30 px-4 py-1.5 rounded-full backdrop-blur-md mb-4 shadow-[0_0_15px_rgba(216,179,106,0.15)]">
          <Sparkles className="w-3.5 h-3.5 text-[#D8B36A] animate-pulse" />
          <span className="text-[10px] font-mono tracking-[0.3em] text-[#D8B36A] uppercase">
            Interactive Portal Matrix
          </span>
        </div>
        <h3 className="text-3xl md:text-5xl font-serif tracking-wide text-[#F5F8FF] uppercase">Explore Genres</h3>
        <p className="text-slate-400 text-xs font-mono tracking-widest mt-3 uppercase max-w-xl mx-auto">
          Click any portal button below to synchronize the reading room with curated masterpiece editions.
        </p>
      </motion.div>

      {/* Grid of Portals */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 md:gap-12 w-full max-w-6xl relative z-10 mb-16">
        {genres.map((genre) => {
          const isSelected = selectedGenre.name === genre.name;
          const isHovered = hoverGenre?.name === genre.name;
          const isActive = isSelected || isHovered;
          const Icon = genre.icon;

          return (
            <div
              key={genre.name}
              className="flex flex-col items-center justify-center relative cursor-pointer group"
              onMouseEnter={() => {
                playHoverTick();
                setHoverGenre(genre);
              }}
              onMouseLeave={() => {
                setHoverGenre(null);
              }}
              onClick={() => {
                playClick();
                setSelectedGenre(genre);
              }}
            >
              {/* The Glowing Energy Portal Circle */}
              <div className="relative w-32 h-32 md:w-36 md:h-36 flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                {/* Outermost animated orbit ring */}
                <div 
                  className={`absolute inset-0 rounded-full border border-dashed transition-all duration-700 ${
                    isActive ? "scale-125 opacity-100 border-[#D8B36A] animate-[spin_15s_linear_infinite]" : "scale-100 opacity-20 border-white/30"
                  }`}
                  style={{ borderColor: isActive ? genre.glow : undefined }}
                />

                {/* Secondary counter-rotating orbit */}
                <div 
                  className={`absolute -inset-1 rounded-full border border-dotted transition-all duration-700 ${
                    isActive ? "scale-115 opacity-80 border-cyan-400/40 animate-[spin_8s_linear_infinite_reverse]" : "scale-100 opacity-0 border-white/10"
                  }`}
                  style={{ borderColor: isActive ? genre.glow : undefined }}
                />

                {/* Middle pulsing glow ring */}
                <div 
                  className={`absolute inset-2 rounded-full portal-glow transition-all duration-500 bg-gradient-to-tr ${genre.color} ${
                    isActive ? "scale-110 opacity-90 shadow-[0_0_35px_rgba(216,179,106,0.5)] animate-pulse" : "scale-90 opacity-25"
                  }`}
                />

                {/* Inner glassmorphic core */}
                <div className={`absolute inset-4 rounded-full glass-panel flex flex-col items-center justify-center transition-all duration-500 z-10 border overflow-hidden ${
                  isSelected ? "border-[#D8B36A] bg-[#D8B36A]/10 shadow-[0_0_20px_rgba(216,179,106,0.3)]" : "border-white/10 group-hover:border-[#D8B36A]/50"
                }`}>
                  {/* Cyber Laser Scanline */}
                  {isActive && <div className="portal-scanline" style={{ background: `linear-gradient(to right, transparent, ${genre.glow}, transparent)` }} />}
                  
                  <Icon className={`w-6 h-6 transition-all duration-500 ${isActive ? "text-[#F8E7C5] scale-110" : "text-[#F5F8FF]/60"}`} />
                  <span className={`text-[10px] tracking-[0.2em] font-sans font-bold mt-2 uppercase transition-colors ${
                    isSelected ? "text-[#D8B36A]" : "text-[#F5F8FF]"
                  }`}>
                    {genre.name}
                  </span>
                </div>
              </div>

              {/* Active selection badge Indicator */}
              {isSelected && (
                <motion.div 
                  layoutId="activeGenreIndicator"
                  className="mt-4 px-3 py-1 rounded-full bg-[#D8B36A]/20 border border-[#D8B36A]/50 text-[#D8B36A] text-[9px] font-mono tracking-widest uppercase flex items-center gap-1.5 shadow-[0_0_10px_rgba(216,179,106,0.3)]"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D8B36A] animate-ping" />
                  PORTAL LOCKED
                </motion.div>
              )}
            </div>
          );
        })}
      </div>

      {/* Interactive Genre Triptych Showcase Shelf */}
      <div className="w-full max-w-6xl relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={displayGenre.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="rounded-2xl border border-[#D8B36A]/30 bg-[#050608]/80 backdrop-blur-xl p-8 md:p-10 shadow-[0_0_40px_rgba(0,0,0,0.8)] relative overflow-hidden"
          >
            {/* Top gold line */}
            <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#D8B36A] to-transparent opacity-60" />

            <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-white/10 pb-6 mb-8 gap-4">
              <div>
                <span className="text-[10px] font-mono tracking-[0.3em] text-[#D8B36A] uppercase block">
                  ACTIVE FREQUENCY MATRIX
                </span>
                <h4 className="text-2xl md:text-3xl font-serif text-white tracking-wide uppercase mt-1">
                  {displayGenre.name} ARCHIVES
                </h4>
              </div>
              <div className="max-w-md text-right">
                <p className="text-xs font-serif italic text-[#F8E7C5]/80">
                  "{displayGenre.quote}"
                </p>
              </div>
            </div>

            {matchingBooks.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {matchingBooks.map((book) => (
                  <div 
                    key={book.id}
                    className="group relative rounded-xl border border-white/10 hover:border-[#D8B36A]/50 bg-white/[0.02] hover:bg-white/[0.05] p-6 transition-all duration-500 flex flex-col justify-between"
                  >
                    <div className="flex items-start gap-5">
                      <div className={`w-16 h-24 rounded shadow-lg bg-gradient-to-tr ${book.coverColor} flex flex-col items-center justify-center p-2 border border-white/15 flex-shrink-0 group-hover:scale-105 transition-transform duration-300`}>
                        <BookOpen className="w-5 h-5 text-white/60 mb-1" />
                        <span className="text-[7px] font-mono text-white/80 uppercase text-center line-clamp-2 leading-tight">
                          {book.title}
                        </span>
                      </div>
                      <div className="space-y-1.5 flex-1">
                        <div className="flex justify-between items-center">
                          <span className="text-[9px] font-mono tracking-widest text-[#D8B36A] uppercase">
                            EDITION {book.year}
                          </span>
                          <span className="text-[9px] font-mono text-slate-400">4.9 ★</span>
                        </div>
                        <h5 className="font-serif text-lg text-white font-medium group-hover:text-[#F8E7C5] transition-colors">
                          {book.title}
                        </h5>
                        <p className="text-xs font-sans text-slate-400 uppercase tracking-wider">
                          By {book.author}
                        </p>
                        <p className="text-xs text-slate-300 font-light line-clamp-2 pt-1 leading-relaxed">
                          {book.description}
                        </p>
                      </div>
                    </div>

                    <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between">
                      <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">
                        {book.chapters?.length || 1} Chapters Available
                      </span>
                      <button
                        onClick={() => {
                          playClick();
                          if (onSelectBook) onSelectBook(book);
                        }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded bg-[#D8B36A]/10 hover:bg-[#D8B36A] border border-[#D8B36A]/40 text-[#D8B36A] hover:text-black font-mono text-[10px] tracking-[0.2em] uppercase font-bold transition-all shadow-[0_0_15px_rgba(216,179,106,0.15)]"
                      >
                        <span>Read Excerpt</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-12 text-center space-y-3">
                <BookOpen className="w-8 h-8 text-slate-600 mx-auto" />
                <p className="text-slate-400 font-mono text-xs uppercase">No volumes synchronized for this matrix yet.</p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
