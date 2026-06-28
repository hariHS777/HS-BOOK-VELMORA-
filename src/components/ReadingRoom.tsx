"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Book } from "@/data/books";
import { useAudioSystem } from "@/context/AudioContext";
import { X, ChevronLeft, ChevronRight, Bookmark, Sparkles, Volume2 } from "lucide-react";

interface ReadingRoomProps {
  book: Book | null;
  onClose: () => void;
}

export default function ReadingRoom({ book, onClose }: ReadingRoomProps) {
  const { playHoverTick, playClick } = useAudioSystem();
  const [currentPage, setCurrentPage] = useState(0);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [isAiExplaining, setIsAiExplaining] = useState(false);
  const [aiExplanation, setAiExplanation] = useState("");
  const [isFlippingIntro, setIsFlippingIntro] = useState(true);
  const [isPageTurning, setIsPageTurning] = useState(false);

  if (!book) return null;

  const totalChapters = book.chapters.length;

  useEffect(() => {
    setIsFlippingIntro(true);
    setCurrentPage(0);
    let flipCount = 0;
    const interval = setInterval(() => {
      setCurrentPage((prev) => {
        if (flipCount < 5) {
          flipCount++;
          return (prev + 1) % totalChapters;
        } else {
          clearInterval(interval);
          setIsFlippingIntro(false);
          return 0;
        }
      });
    }, 180);
    return () => clearInterval(interval);
  }, [book, totalChapters]);

  const handleNextPage = () => {
    if (currentPage < totalChapters - 1 && !isPageTurning && !isFlippingIntro) {
      playClick();
      setIsPageTurning(true);
      setTimeout(() => {
        setCurrentPage(prev => prev + 1);
        setIsPageTurning(false);
      }, 350);
      setIsAiExplaining(false);
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 0 && !isPageTurning && !isFlippingIntro) {
      playClick();
      setIsPageTurning(true);
      setTimeout(() => {
        setCurrentPage(prev => prev - 1);
        setIsPageTurning(false);
      }, 350);
      setIsAiExplaining(false);
    }
  };

  const explainChapterWithAi = () => {
    playClick();
    setIsAiExplaining(true);
    
    // Simulate complex AI analysis of this specific chapter
    const explanations: { [key: string]: string[] } = {
      frankenstein: [
        "In this opening chapter, Mary Shelley builds the theme of ambition, family honor, and obsession. Victor's lineage and Genevese background frame him as a man of status whose tragic flaws are self-inflicted rather than born of poverty.",
        "Shelley introduces Elizabeth Lavenza as a contrast to Victor's scientific curiosity. Her poetic, artistic nature represents the Romantic ideals of beauty and emotional purity, juxtaposed against Victor's rationalist drive.",
        "Victor's transition to the University of Ingolstadt marks his descent into obsessive isolation. Leaving his family network represents the severance of human connection necessary to birth the monster."
      ],
      dracula: [
        "Stoker uses the diary format to build psychological realism. The delayed trains and gothic settings establish a sense of unease, mapping the friction between modern technology and ancient supernatural forces.",
        "This iconic throat-grabbing scene showcases Dracula's primal animalistic rage, which is immediately checked by the religious power of the crucifix. It embodies the late-Victorian anxiety between Christian faith and bestial temptations.",
        "The describe of Castle Dracula positioned on a sheer precipice represents the sublime gothic aesthetic—a mixture of awe, terror, isolation, and absolute vulnerability."
      ]
    };

    const bookExps = explanations[book.id] || [
      "This section delves deep into the existential crisis of the protagonist. The elegant prose reflects the conflict between societal expectations and individual desires.",
      "The themes of self-discovery and aesthetic decay are highlighted, inviting the reader to reflect on their own mortality and inner mirror.",
      "A dramatic turning point where structural motifs of light and shadow collide, setting the stage for the final resolution of the masterpiece."
    ];

    setAiExplanation(bookExps[currentPage] || "Analyzing this passage...");

    // Optionally narrate using Web Speech API
    if (typeof window !== "undefined" && window.speechSynthesis) {
      window.speechSynthesis.cancel();
      const text = bookExps[currentPage] || "Analyzing this passage...";
      const utterance = new SpeechSynthesisUtterance("AI explanation: " + text);
      utterance.rate = 1.05;
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 w-full h-full bg-[#050608]/95 backdrop-blur-2xl z-50 flex items-center justify-center p-6 overflow-y-auto"
      >
        {/* Full-screen Content Container */}
        <div className="w-full max-w-6xl relative flex flex-col h-[90vh] md:h-[80vh] justify-between">
          
          {/* Header Controls */}
          <div className="flex justify-between items-center pb-4 border-b border-white/10">
            <div>
              <h2 className="text-xs tracking-[0.3em] text-[#D8B36A] uppercase font-semibold">Luxury Reading Mode</h2>
              <h3 className="text-lg font-serif text-[#F5F8FF]">{book.title} — {book.author}</h3>
            </div>
            
            <button
              onClick={() => {
                playClick();
                onClose();
              }}
              onMouseEnter={playHoverTick}
              className="p-3 rounded-full hover:bg-white/5 border border-white/10 hover:border-red-400/40 text-[#F5F8FF]/60 hover:text-red-400 transition-all duration-300"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Realistic 3D Book & AI Panels */}
          <div className="flex-1 flex flex-col lg:flex-row gap-8 items-center justify-center my-6 overflow-hidden">
            
            {/* The Book Simulator */}
            <div className="flex-1 w-full max-w-2xl aspect-[4/3] relative flex justify-center items-center">
              {/* Floating Holographic Bookmark */}
              {isBookmarked && (
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute top-0 right-12 z-30 pointer-events-none"
                >
                  <Bookmark className="w-8 h-12 text-[#D8B36A] fill-[#D8B36A] filter drop-shadow-[0_0_10px_rgba(216,179,106,0.6)]" />
                </motion.div>
              )}

              {/* Book Spread */}
              <div className="w-full h-full glass-panel rounded-2xl p-6 md:p-10 paper-texture text-[#1a1712] relative flex gap-6 md:gap-12 shadow-[0_30px_70px_rgba(0,0,0,0.9)] overflow-hidden">
                {/* Center fold shadow */}
                <div className="absolute top-0 bottom-0 left-1/2 -ml-[1px] w-[2px] bg-gradient-to-r from-black/20 via-black/40 to-black/20 z-20 hidden md:block" />
                
                {/* 3D Page Flip Animation Layer */}
                {(isFlippingIntro || isPageTurning) && (
                  <motion.div
                    key={currentPage}
                    initial={{ rotateY: 0 }}
                    animate={{ rotateY: -180 }}
                    transition={{ duration: 0.35, ease: "easeInOut" }}
                    style={{ transformOrigin: "left center", backfaceVisibility: "hidden" }}
                    className="absolute top-6 bottom-16 left-1/2 w-[calc(50%-24px)] md:w-[calc(50%-40px)] bg-[#FAF7F0] border-l border-black/10 z-30 shadow-[-10px_10px_20px_rgba(0,0,0,0.15)] origin-left flex flex-col justify-between p-3 md:p-5 text-[#1a1712] paper-texture hidden md:flex"
                  >
                    <div>
                      <span className="text-[10px] tracking-[0.2em] text-[#D8B36A] font-sans font-bold block uppercase border-b border-[#D8B36A]/20 pb-2 mb-4">
                        {book.chapters[currentPage % totalChapters].title}
                      </span>
                      <p className="font-serif text-xs md:text-sm leading-relaxed opacity-45 select-none">
                        {book.chapters[currentPage % totalChapters].content.substring(0, 120)}...
                      </p>
                    </div>
                  </motion.div>
                )}
                
                {/* Left Page (Chapter Title & Text) */}
                <div className="flex-1 flex flex-col justify-between overflow-y-auto pr-0 md:pr-3 relative w-full">
                  <div>
                    <span className="text-[10px] tracking-[0.2em] text-[#D8B36A] font-sans font-bold block uppercase border-b border-[#D8B36A]/20 pb-2 mb-4">
                      {book.chapters[currentPage].title}
                    </span>
                    <p className="font-serif text-sm md:text-base leading-relaxed text-justify indent-8 first-letter:text-3xl first-letter:font-bold first-letter:text-[#D8B36A] first-letter:mr-2 first-letter:float-left">
                      {book.chapters[currentPage].content}
                    </p>
                  </div>
                  <span className="text-[10px] text-center text-[#1a1712]/40 mt-6">
                    Page {currentPage * 2 + 1}
                  </span>
                </div>
 
                {/* Right Page (Extended Text / Reading metadata) - Hidden on Mobile */}
                <div className="flex-1 flex flex-col justify-between overflow-y-auto pl-3 relative hidden md:flex">
                  <div className="flex flex-col justify-center items-center h-full text-center p-4">
                    <p className="font-serif italic text-sm text-[#1a1712]/70 leading-relaxed mb-6">
                      "True masterpieces are not read to pass the time, but to expand the architecture of consciousness."
                    </p>
                    
                    {/* Bookmark trigger */}
                    <button
                      onClick={() => {
                        playClick();
                        setIsBookmarked(!isBookmarked);
                      }}
                      onMouseEnter={playHoverTick}
                      className="px-4 py-2 rounded-full border border-black/10 hover:bg-black/5 text-[10px] tracking-[0.25em] uppercase font-sans font-semibold transition-all duration-300"
                    >
                      {isBookmarked ? "REMOVE BOOKMARK" : "ADD BOOKMARK"}
                    </button>
                  </div>
                  <span className="text-[10px] text-center text-[#1a1712]/40 mt-6">
                    Page {currentPage * 2 + 2}
                  </span>
                </div>
              </div>
            </div>

            {/* AI Margin Notes Panel */}
            <div className="w-full lg:w-80 glass-panel-gold rounded-2xl p-6 border border-[#D8B36A]/20 h-full flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 border-b border-[#D8B36A]/10 pb-3 mb-4">
                  <Sparkles className="w-4 h-4 text-[#D8B36A]" />
                  <span className="text-[10px] tracking-[0.2em] font-semibold text-[#F5F8FF]">AI MARGIN NOTES</span>
                </div>

                <AnimatePresence mode="wait">
                  {isAiExplaining ? (
                    <motion.div
                      key="exp"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="text-xs text-[#F5F8FF]/80 leading-relaxed font-sans space-y-3"
                    >
                      <p>{aiExplanation}</p>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="idle"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-xs text-[#F5F8FF]/40 italic text-center py-12"
                    >
                      Tap "EXPLAIN CHAPTER" to receive deep thematic analysis from the AI Librarian.
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <button
                onClick={explainChapterWithAi}
                onMouseEnter={playHoverTick}
                className="w-full mt-6 py-3 rounded-full bg-[#D8B36A] hover:bg-[#F8E7C5] text-[#050608] text-[10px] tracking-[0.2em] font-semibold uppercase transition-all duration-300"
              >
                EXPLAIN CHAPTER
              </button>
            </div>

          </div>

          {/* Footer Page Navigation Controls */}
          <div className="flex justify-between items-center pt-4 border-t border-white/10">
            <button
              onClick={handlePrevPage}
              disabled={currentPage === 0}
              onMouseEnter={playHoverTick}
              className="flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 hover:border-[#D8B36A] disabled:opacity-30 disabled:hover:border-white/10 transition-colors text-xs tracking-wider"
            >
              <ChevronLeft className="w-4 h-4" /> PREV CHAPTER
            </button>

            <span className="text-[10px] tracking-[0.3em] text-[#F5F8FF]/40">
              CHAPTER {currentPage + 1} OF {totalChapters}
            </span>

            <button
              onClick={handleNextPage}
              disabled={currentPage === totalChapters - 1}
              onMouseEnter={playHoverTick}
              className="flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 hover:border-[#D8B36A] disabled:opacity-30 disabled:hover:border-white/10 transition-colors text-xs tracking-wider"
            >
              NEXT CHAPTER <ChevronRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      </motion.div>
    </AnimatePresence>
  );
}
