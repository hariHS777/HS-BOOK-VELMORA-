"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Book, booksData } from "@/data/books";
import { useAudioSystem } from "@/context/AudioContext";
import { Sparkles, Star } from "lucide-react";

interface FeaturedBooksProps {
  onSelectBook: (book: Book) => void;
  onTraceThread?: (book: Book) => void;
}

const editionBadges: { [key: string]: string } = {
  frankenstein: "ASTRO EDITION",
  dracula: "CHRONO VAULT",
  "dorian-gray": "CYBER VECTOR",
  gatsby: "ORBIT CODE",
};

const ratings: { [key: string]: string } = {
  frankenstein: "4.9",
  dracula: "4.8",
  "dorian-gray": "4.95",
  gatsby: "4.7",
};

export default function FeaturedBooks({ onSelectBook, onTraceThread }: FeaturedBooksProps) {
  const { playHoverTick, playClick } = useAudioSystem();
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selectedGenre, setSelectedGenre] = useState<string>("all");
  const [tiltAngles, setTiltAngles] = useState<{ [key: string]: { x: number; y: number } }>({});

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>, bookId: string) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Convert to angle between -14 and +14 degrees
    const tiltX = -((y - rect.height / 2) / (rect.height / 2)) * 14;
    const tiltY = ((x - rect.width / 2) / (rect.width / 2)) * 14;
    
    setTiltAngles(prev => ({
      ...prev,
      [bookId]: { x: tiltX, y: tiltY }
    }));
  };

  const handleMouseLeave = (bookId: string) => {
    setHoveredId(null);
    setTiltAngles(prev => ({
      ...prev,
      [bookId]: { x: 0, y: 0 }
    }));
  };

  const filteredBooks = selectedGenre === "all"
    ? booksData
    : booksData.filter(b => b.genre.toLowerCase().includes(selectedGenre.toLowerCase()));

  return (
    <section id="collection" className="py-24 px-6 relative z-10 max-w-7xl mx-auto border-t border-white/5">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-6">
        <div>
          <span className="text-[10px] font-mono tracking-[0.3em] text-[#D8B36A] uppercase block font-semibold">
            COHESIVE NARRATIVE THREADS
          </span>
          <h2 className="font-serif text-[32px] md:text-[40px] text-white font-normal mt-2 tracking-wide uppercase">
            FEATURED RELEASES
          </h2>
        </div>

        <div className="text-center md:text-right max-w-md">
          <p className="text-slate-400 text-xs leading-relaxed font-sans">
            Discover our curated selection of fine masterworks. Immerse yourself in premium digital stardust editions.
          </p>
        </div>
      </div>

      {/* Explore Genres Ribbon */}
      <div className="flex flex-col items-center justify-center mb-16 space-y-4">
        <span className="text-[10px] font-mono tracking-[0.25em] text-[#D8B36A] uppercase">
          EXPLORE GENRES
        </span>
        <div className="flex flex-wrap gap-3 justify-center">
          {[
            { id: "all", label: "ALL THEMES" },
            { id: "sci-fi", label: "SCI-FI" },
            { id: "fantasy", label: "FANTASY" },
            { id: "mystery", label: "MYSTERY" },
            { id: "romance", label: "ROMANCE" },
            { id: "history", label: "HISTORY" },
            { id: "technology", label: "TECH" },
            { id: "business", label: "BUSINESS" },
          ].map((tab) => {
            const isActive = selectedGenre === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  playClick();
                  setSelectedGenre(tab.id);
                }}
                onMouseEnter={playHoverTick}
                className={`uiverse-btn font-sans text-[10px] font-bold tracking-[0.25em] px-4 py-2 transition-all duration-300 ${
                  isActive ? "active text-black" : "text-slate-400"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Books Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedGenre}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.4 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 justify-items-center relative"
        >
          {filteredBooks.map((book) => {
            const isHovered = hoveredId === book.id;
            const tilt = tiltAngles[book.id] || { x: 0, y: 0 };
            const badge = editionBadges[book.id] || "LUXURY EDITION";
            const rating = ratings[book.id] || "4.9";

            return (
              <div
                key={book.id}
                className="relative group py-10 px-4 flex flex-col items-center cursor-pointer transition-all duration-500 ease-out w-full max-w-[240px]"
                onClick={() => {
                  playClick();
                  onSelectBook(book);
                }}
              >
                {/* Background Arch Stand */}
                <div className="absolute inset-x-0 top-2 bottom-24 flex items-center justify-center pointer-events-none z-0">
                  <div className="w-[190px] h-[290px] rounded-t-full border border-dashed border-[#D8B36A]/20 group-hover:border-[#D8B36A]/50 transition-all duration-700 relative flex items-end justify-center">
                    <div className="absolute bottom-0 w-[160px] h-[2px] bg-gradient-to-r from-transparent via-[#D8B36A]/40 to-transparent" />
                    <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#F8E7C5] shadow-[0_0_8px_#F8E7C5]" />
                  </div>
                </div>

                {/* Ambient Glow / Aura Lighting effect */}
                <div
                  className={`absolute inset-0 m-auto w-[180px] h-[280px] rounded-full bg-gradient-to-tr ${book.coverColor} opacity-25 blur-3xl group-hover:opacity-75 group-hover:scale-115 transition-all duration-700 pointer-events-none z-0`}
                />
                {/* Core Halo Accent */}
                <div
                  className={`absolute inset-0 m-auto w-44 h-64 rounded-full border border-dashed transition-all duration-1000 pointer-events-none z-0 ${
                    isHovered ? "opacity-50 scale-120 rotate-45" : "opacity-0 scale-95"
                  }`}
                  style={{ 
                    borderColor: book.embossColor,
                    boxShadow: `0 0 35px ${book.embossColor}60, inset 0 0 15px ${book.embossColor}30`
                  }}
                />

                {/* 3D Interactive Book */}
                <div
                  className="w-44 h-64 relative transition-all duration-200 ease-out z-10 shadow-2xl rounded-r"
                  onMouseEnter={() => {
                    playHoverTick();
                    setHoveredId(book.id);
                  }}
                  onMouseMove={(e) => handleMouseMove(e, book.id)}
                  onMouseLeave={() => handleMouseLeave(book.id)}
                  style={{
                    transform: isHovered
                      ? `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale(1.08) translateZ(15px)`
                      : "rotateY(-12deg) rotateX(4deg) translateZ(0px)",
                    transformStyle: "preserve-3d",
                  }}
                >
                  {/* Book Cover */}
                  <div className={`absolute inset-0 rounded-r bg-gradient-to-b ${book.coverColor} border-r border-t border-b border-white/10 flex flex-col justify-between p-5 shadow-2xl overflow-hidden`}>
                    <div
                      className="absolute inset-2 border border-dashed rounded pointer-events-none opacity-25"
                      style={{ borderColor: book.embossColor }}
                    />

                    {/* Top Badge */}
                    <div className="flex justify-between items-center text-[8px] tracking-[0.25em] text-[#F8E7C5]/60 uppercase font-mono z-10">
                      <span>{badge}</span>
                      <Sparkles className="w-3 h-3 text-[#D8B36A]/60 animate-pulse" />
                    </div>

                    {/* Title & Author */}
                    <div className="text-center z-10 my-auto">
                      <h3 className={`font-serif text-[15px] leading-tight font-medium tracking-wide ${book.textColor}`}>
                        {book.title}
                      </h3>
                      <div className="w-6 h-[1px] bg-[#D8B36A]/40 mx-auto my-2" />
                      <p className="font-sans text-[9px] text-slate-300/70 tracking-widest uppercase font-light">
                        {book.author}
                      </p>
                    </div>

                    {/* Footer Info */}
                    <div className="flex justify-between items-center text-[8px] text-slate-300/50 uppercase font-mono tracking-wider border-t border-white/10 pt-2 z-10">
                      <span className="flex items-center gap-1 text-[#D8B36A]">
                        <Star className="w-2.5 h-2.5 fill-[#D8B36A]" />
                        {rating}
                      </span>
                      <span>{book.year}</span>
                    </div>
                  </div>

                  {/* Book Spine (3D Left Edge) */}
                  <div
                    className="absolute left-0 top-0 w-4 h-full origin-left bg-black/80 brightness-75 rounded-l-[2px] border-l border-white/5"
                    style={{ transform: "rotateY(-90deg)" }}
                  />
                </div>

                {/* Details & Action Button below */}
                <div className="mt-8 text-center max-w-[200px] z-10 space-y-1 flex flex-col items-center">
                  <h4 className="font-serif text-sm text-slate-100 font-medium tracking-wide group-hover:text-[#F8E7C5] transition-colors">
                    {book.title}
                  </h4>
                  <p className="font-sans text-[11px] text-slate-400 tracking-wider uppercase font-light">
                    {book.author}
                  </p>
                  
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      playClick();
                      if (onTraceThread) {
                        onTraceThread(book);
                      } else {
                        onSelectBook(book);
                      }
                    }}
                    onMouseEnter={playHoverTick}
                    className="cursor-pointer relative bg-white/5 py-2 rounded-full min-w-[8.5rem] min-h-[2.2rem] group/tbtn max-w-full flex items-center justify-start hover:bg-[#D8B36A] transition-all duration-[0.8s] ease-[cubic-bezier(0.510,0.026,0.368,1.016)] shadow-[inset_1px_2px_5px_#00000080] border border-white/5 mt-3"
                  >
                    <div className="absolute flex px-1 py-0.5 justify-start items-center inset-0">
                      <div className="w-[0%] group-hover/tbtn:w-full transition-all duration-[1s] ease-[cubic-bezier(0.510,0.026,0.368,1.016)]" />
                      <div className="rounded-full shrink-0 flex justify-center items-center shadow-[inset_1px_-1px_3px_0_black] h-full aspect-square bg-[#D8B36A] transition-all duration-[1s] ease-[cubic-bezier(0.510,0.026,0.368,1.016)] group-hover/tbtn:bg-black p-1.5">
                        <div className="w-2.5 h-2.5 text-black group-hover/tbtn:text-white group-hover/tbtn:-rotate-45 transition-all duration-[1s] ease-[cubic-bezier(0.510,0.026,0.368,1.016)]">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 16 16"
                            className="w-full h-full"
                          >
                            <path
                              fill="currentColor"
                              d="M12.175 9H0V7H12.175L6.575 1.4L8 0L16 8L8 16L6.575 14.6L12.175 9Z"
                            />
                          </svg>
                        </div>
                      </div>
                    </div>
                    <div className="pl-[3rem] pr-[1rem] group-hover/tbtn:pl-[1rem] group-hover/tbtn:pr-[3rem] transition-all duration-[1s] ease-[cubic-bezier(0.510,0.026,0.368,1.016)] group-hover/tbtn:text-black text-slate-300 font-mono text-[9px] tracking-widest uppercase">
                      Trace Thread
                    </div>
                  </button>
                </div>
              </div>
            );
          })}
        </motion.div>
      </AnimatePresence>

      {/* Decorative Light Curve Line */}
      <div className="mt-16 w-full h-[1px] bg-gradient-to-r from-transparent via-[#D8B36A]/20 to-transparent relative flex justify-center">
        <div className="absolute -top-1 w-2 h-2 rounded-full bg-[#D8B36A]/40 animate-ping" />
      </div>
    </section>
  );
}
