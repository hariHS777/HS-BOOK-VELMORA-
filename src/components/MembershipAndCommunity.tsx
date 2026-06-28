"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { useAudioSystem } from "@/context/AudioContext";
import { Flame, BookOpen } from "lucide-react";
import confetti from "canvas-confetti";

const LeafSVG = ({ className }: { className: string }) => (
  <svg className={className} viewBox="0 0 200 450" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path className="fil-leaf-1" d="M121.86 141.25c16.73,2.91 65.77,9.16 77.74,-14.94 14.49,-29.19 12.6,-56.91 -15.12,-69.09 -11.3,-4.96 -22.28,-7.7 -32.28,-9.66 -24.58,24.72 -41.22,75.51 -43.83,83.82 4.31,3.56 8.81,6.86 13.49,9.87zm-17.26 41.05c2.87,7.92 8.26,29.59 7.63,79.7 -0.16,12.74 -0.48,25.41 -0.81,38.43 -1.4,55.59 -2.96,117.52 7.12,210.69l-7.09 0.75c-10.12,-93.56 -8.56,-155.77 -7.15,-211.61 0.33,-13.06 0.65,-25.77 0.81,-38.35 0.53,-42.42 -3.06,-63.29 -5.69,-72.77 -7.55,8.48 -18.48,15.07 -34.33,16.54 -26.77,2.47 -43.19,-16.99 -52.84,-36.58 16.49,-8.49 65.65,-32.22 98.27,-31.47 1.86,1.42 3.76,2.8 5.69,4.13 -0.15,5.56 -1.43,24.61 -11.62,40.53zm-41.18 -148.65c-0.32,0.84 1.68,9.87 -6.19,10.71 -7.87,0.84 -3.26,-5.14 -6.82,-7.98 -3.57,-2.84 -9.97,-14.59 1.99,-15.96 11.97,-1.37 11.02,13.23 11.02,13.23zm124.63 55.54c0,0 -3.89,14.8 -10.18,18.69 -6.3,3.88 -22.78,7.24 -28.87,0.11 -6.09,-7.14 -1.57,-31.71 17.64,-30.45 19.21,1.26 22.68,8.4 21.42,11.65zm-101.53 67.51c0,0 5.88,5.56 5.46,9.87 -0.42,4.3 -5.78,19.21 -14.07,20.05 -8.29,0.84 -24.15,-6.82 -21.84,-17.53 2.31,-10.71 10.5,-11.34 12.6,-10.6 2.1,0.74 3.36,2.1 17.85,-1.78zm61.49 -109.94c-12.74,-2.33 -23.63,-3.69 -31.15,-7.4 0,0 -2.41,15.22 -4.51,19.74 -2.1,4.51 -6.3,17.32 -14.8,21.1 -8.5,3.78 -9.87,-28.14 4.62,-45.15 0,0 -10.13,-4.4 -22.34,-9.92 -11.47,31.21 -7.3,64.58 -7.28,64.68l-0.48 0.06c9.73,14.77 20.76,28.04 33.37,39.01 3.68,-11.43 19.48,-57.46 42.58,-82.12zm-71.44 -23.1c-16.59,-7.55 -35.59,-16.58 -38.25,-19.47 -1.97,-2.14 -4.87,-3.72 -7.63,-4.2 9.11,27.4 20.23,54.59 34.36,78.62 1.13,1.92 2.28,3.82 3.45,5.7 -0.66,-11.21 -0.85,-36.56 8.07,-60.65zm-49.59 -23.57c-2.34,0.66 -4.05,2.62 -4.09,6.41 -0.1,9.45 -9.03,35.38 -9.03,35.38 0,0 33.07,14.91 22.99,23.1 -10.08,8.19 -25.41,-8.5 -26.35,-9.34 0,0 -5.94,16.24 -8.44,35.85 11.53,-1.14 38.81,-2.11 72.53,8.35 -4.45,-6.19 -8.65,-12.68 -12.61,-19.42 -14.44,-24.56 -25.77,-52.36 -35.01,-80.32zm-25.33 95.01c-0.61,6.01 -0.86,12.26 -0.49,18.39 0,0 56.17,-9.87 57.33,8.71 1.15,18.58 -58.48,9.45 -58.48,9.45 0,0 2.71,16.68 10.73,34.23 16.07,-8.25 62.14,-30.45 95.29,-31.76l-1.75 -1.5 0.01 -0.03c-9.54,-8.13 -18.2,-17.54 -26.08,-27.89l-0.01 0.04c-36.16,-12.16 -65.36,-10.82 -76.53,-9.63z" />
  </svg>
);

interface Tier {
  name: string;
  badge: string;
  price: string;
  glowColor: string;
  borderStyle: string;
  features: string[];
}

const tiers: Tier[] = [
  {
    name: "Silver Tier",
    badge: "STATION: CURATED",
    price: "$9/mo",
    glowColor: "rgba(245, 248, 255, 0.15)",
    borderStyle: "border-white/10",
    features: ["Access to 50+ Gothic Classics", "Standard Narrative Thread HUD", "AI Basic Summaries & Themes"]
  },
  {
    name: "Gold Orbit",
    badge: "REFRACTION LOOP",
    price: "$19/mo",
    glowColor: "rgba(216, 179, 106, 0.3)",
    borderStyle: "border-[#D8B36A]/40",
    features: ["Access to Full Starlight Library", "Audio Feedback & Soundscapes", "AI Deep Margin Explanations", "Daily Aurelia Scholar Tokens"]
  },
  {
    name: "Diamond Vector",
    badge: "CHRONO VAULT",
    price: "$39/mo",
    glowColor: "rgba(167, 216, 255, 0.35)",
    borderStyle: "border-blue-400/30",
    features: ["All Gold Orbit Features", "Unlimited Aurelia Decoder Chats", "Leather-Bound Physical Print Editions", "Early Access to New Masterpieces"]
  },
  {
    name: "AI Infinity",
    badge: "CELESTIAL TRIPTYCH",
    price: "$99/mo",
    glowColor: "rgba(248, 231, 197, 0.5)",
    borderStyle: "border-[#D8B36A]",
    features: ["Full Infinite Orbital Access", "Co-create Narratives with AI Authoring", "Lifetime Physical Delivery Queue", "VVIP Digital Art Vernissage Passes"]
  }
];

interface MembershipProps {
  onSelectTier?: (tier: { name: string; price: string }) => void;
}

export default function MembershipAndCommunity({ onSelectTier }: MembershipProps = {}) {
  const { playHoverTick, playClick } = useAudioSystem();
  const [selectedTier, setSelectedTier] = useState<string | null>("Gold Orbit");
  const [streakCount, setStreakCount] = useState(14);
  const [claimedStreak, setClaimedStreak] = useState(false);
  const [glarePos, setGlarePos] = useState<{ [key: number]: { x: number; y: number } }>({});

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>, idx: number) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setGlarePos(prev => ({
      ...prev,
      [idx]: { x, y }
    }));
  };

  const handleClaimStreak = () => {
    if (claimedStreak) return;
    playClick();
    setStreakCount(prev => prev + 1);
    setClaimedStreak(true);
    
    confetti({
      particleCount: 120,
      spread: 80,
      origin: { y: 0.6 },
      colors: ["#D8B36A", "#F8E7C5", "#A7D8FF"]
    });
  };

  return (
    <section id="membership" className="py-24 px-6 relative z-10 max-w-7xl mx-auto border-t border-white/5">
      {/* SVG Turbulence Filters for Electric Card Effect */}
      <svg className="svg-container">
        <defs>
          <filter id="turbulent-1" colorInterpolationFilters="sRGB" x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence type="turbulence" baseFrequency="0.02" numOctaves={10} result="noise1" seed={1} />
            <feOffset in="noise1" dx={0} dy={0} result="offsetNoise1">
              <animate attributeName="dy" values="700; 0" dur="6s" repeatCount="indefinite" calcMode="linear" />
            </feOffset>
            <feTurbulence type="turbulence" baseFrequency="0.02" numOctaves={10} result="noise2" seed={1} />
            <feOffset in="noise2" dx={0} dy={0} result="offsetNoise2">
              <animate attributeName="dy" values="0; -700" dur="6s" repeatCount="indefinite" calcMode="linear" />
            </feOffset>
            <feTurbulence type="turbulence" baseFrequency="0.02" numOctaves={10} result="noise3" seed={2} />
            <feOffset in="noise3" dx={0} dy={0} result="offsetNoise3">
              <animate attributeName="dx" values="490; 0" dur="6s" repeatCount="indefinite" calcMode="linear" />
            </feOffset>
            <feTurbulence type="turbulence" baseFrequency="0.02" numOctaves={10} result="noise4" seed={2} />
            <feOffset in="noise4" dx={0} dy={0} result="offsetNoise4">
              <animate attributeName="dx" values="0; -490" dur="6s" repeatCount="indefinite" calcMode="linear" />
            </feOffset>
            <feComposite in="offsetNoise1" in2="offsetNoise2" result="part1" />
            <feComposite in="offsetNoise3" in2="offsetNoise4" result="part2" />
            <feBlend in="part1" in2="part2" mode="color-dodge" result="combinedNoise" />
            <feDisplacementMap in="SourceGraphic" in2="combinedNoise" scale={30} xChannelSelector="R" yChannelSelector="B" />
          </filter>

          <filter id="turbulent-2" colorInterpolationFilters="sRGB" x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence type="turbulence" baseFrequency="0.02" numOctaves={10} result="noise1" seed={3} />
            <feOffset in="noise1" dx={0} dy={0} result="offsetNoise1">
              <animate attributeName="dy" values="500; 0" dur="8s" repeatCount="indefinite" calcMode="linear" />
            </feOffset>
            <feTurbulence type="turbulence" baseFrequency="0.02" numOctaves={10} result="noise2" seed={3} />
            <feOffset in="noise2" dx={0} dy={0} result="offsetNoise2">
              <animate attributeName="dy" values="0; -500" dur="8s" repeatCount="indefinite" calcMode="linear" />
            </feOffset>
            <feTurbulence type="turbulence" baseFrequency="0.02" numOctaves={10} result="noise3" seed={4} />
            <feOffset in="noise3" dx={0} dy={0} result="offsetNoise3">
              <animate attributeName="dx" values="350; 0" dur="8s" repeatCount="indefinite" calcMode="linear" />
            </feOffset>
            <feTurbulence type="turbulence" baseFrequency="0.02" numOctaves={10} result="noise4" seed={4} />
            <feOffset in="noise4" dx={0} dy={0} result="offsetNoise4">
              <animate attributeName="dx" values="0; -350" dur="8s" repeatCount="indefinite" calcMode="linear" />
            </feOffset>
            <feComposite in="offsetNoise1" in2="offsetNoise2" result="part1" />
            <feComposite in="offsetNoise3" in2="offsetNoise4" result="part2" />
            <feBlend in="part1" in2="part2" mode="color-dodge" result="combinedNoise" />
            <feDisplacementMap in="SourceGraphic" in2="combinedNoise" scale={30} xChannelSelector="R" yChannelSelector="B" />
          </filter>

          <filter id="turbulent-3" colorInterpolationFilters="sRGB" x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence type="turbulence" baseFrequency="0.02" numOctaves={10} result="noise1" seed={5} />
            <feOffset in="noise1" dx={0} dy={0} result="offsetNoise1">
              <animate attributeName="dy" values="600; 0" dur="7s" repeatCount="indefinite" calcMode="linear" />
            </feOffset>
            <feTurbulence type="turbulence" baseFrequency="0.02" numOctaves={10} result="noise2" seed={5} />
            <feOffset in="noise2" dx={0} dy={0} result="offsetNoise2">
              <animate attributeName="dy" values="0; -600" dur="7s" repeatCount="indefinite" calcMode="linear" />
            </feOffset>
            <feTurbulence type="turbulence" baseFrequency="0.02" numOctaves={10} result="noise3" seed={6} />
            <feOffset in="noise3" dx={0} dy={0} result="offsetNoise3">
              <animate attributeName="dx" values="420; 0" dur="7s" repeatCount="indefinite" calcMode="linear" />
            </feOffset>
            <feTurbulence type="turbulence" baseFrequency="0.02" numOctaves={10} result="noise4" seed={6} />
            <feOffset in="noise4" dx={0} dy={0} result="offsetNoise4">
              <animate attributeName="dx" values="0; -420" dur="7s" repeatCount="indefinite" calcMode="linear" />
            </feOffset>
            <feComposite in="offsetNoise1" in2="offsetNoise2" result="part1" />
            <feComposite in="offsetNoise3" in2="offsetNoise4" result="part2" />
            <feBlend in="part1" in2="part2" mode="color-dodge" result="combinedNoise" />
            <feDisplacementMap in="SourceGraphic" in2="combinedNoise" scale={30} xChannelSelector="R" yChannelSelector="B" />
          </filter>
        </defs>
      </svg>

      {/* Membership Section Header */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-6">
        <div>
          <span className="text-[10px] font-mono tracking-[0.3em] text-[#D8B36A] uppercase block font-semibold">
            ASCEND YOUR EXPERIENCE
          </span>
          <h2 className="font-serif text-[32px] md:text-[40px] text-white font-normal mt-2 tracking-wide uppercase">
            PREMIUM MEMBERSHIP
          </h2>
        </div>

        <div className="text-center md:text-right max-w-md">
          <p className="text-slate-400 text-xs leading-relaxed font-sans">
            Select an orbital tier to unlock custom physical prints and neural thematic decoders. Synchronize your reading queues across starlight stations.
          </p>
        </div>
      </div>

      {/* Tier Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
        {tiers.map((tier, idx) => {
          const isSelected = selectedTier === tier.name;
          const pos = glarePos[idx] || { x: 0, y: 0 };

          return (
            <div
              key={tier.name}
              className={`electric-card-wrapper electric-tier-${idx + 1} h-[450px] transition-all duration-500 overflow-hidden cursor-pointer group ${
                isSelected ? "scale-105 shadow-[0_0_35px_rgba(216,179,106,0.25)]" : "shadow-xl"
              }`}
              onMouseMove={(e) => handleMouseMove(e, idx)}
              onMouseEnter={playHoverTick}
              onClick={() => {
                playClick();
                setSelectedTier(tier.name);
              }}
            >
              {/* Electric glow layer assets */}
              <div className="electric-inner-wrapper">
                <div className="electric-border-layer">
                  <div className="electric-card-main" />
                </div>
                <div className="electric-glow-layer-1" />
                <div className="electric-glow-layer-2" />
              </div>
              <div className="electric-overlay" />
              <div className="electric-bg-glow" />

              {/* Card Content Layer */}
              <div className="electric-card-content p-7 justify-between">
                {/* Moving glare highlight */}
                <div
                  className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background: `radial-gradient(circle 130px at ${pos.x}px ${pos.y}px, rgba(255, 255, 255, 0.08), transparent 70%)`
                  }}
                />

                <div>
                  {/* Badge Header */}
                  <div className="flex justify-between items-center mb-6">
                    <span className="text-[9px] font-mono tracking-[0.25em] text-[#D8B36A] uppercase font-bold px-2.5 py-1 rounded bg-[#D8B36A]/10 border border-[#D8B36A]/20">
                      {tier.badge}
                    </span>
                  </div>

                  {/* Tier Name & Price */}
                  <h3 className="font-serif text-lg text-white font-medium tracking-wide">
                    {tier.name}
                  </h3>
                  <div className="my-4">
                    <span className="text-3xl font-serif font-normal text-[#F8E7C5]">
                      {tier.price}
                    </span>
                  </div>

                  <div className="w-8 h-[1px] bg-[#D8B36A]/30 mb-6" />

                  {/* Features List */}
                  <ul className="space-y-3.5 text-xs text-slate-300 font-sans tracking-wide font-light">
                    {(tier.features || []).map((feat, i) => (
                      <li key={i} className="flex gap-2.5 items-start">
                        <span className="w-1.5 h-1.5 bg-[#D8B36A] rounded-full mt-1.5 flex-shrink-0" />
                        <span className="leading-relaxed">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action Button */}
                {isSelected ? (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      playClick();
                      if (onSelectTier) {
                        onSelectTier({ name: tier.name, price: tier.price });
                      }
                    }}
                    className="w-full py-3.5 rounded-sm text-[10px] font-mono tracking-[0.25em] font-bold uppercase transition-all duration-300 mt-6 relative z-20 bg-[#D8B36A] hover:bg-[#F8E7C5] text-black shadow-[0_0_20px_rgba(216,179,106,0.3)]"
                  >
                    ACTIVE STATION &gt;
                  </button>
                ) : (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      playClick();
                      if (onSelectTier) {
                        onSelectTier({ name: tier.name, price: tier.price });
                      }
                    }}
                    className="w-full mt-6 relative z-20 brightness-150 dark:brightness-100 group/btn hover:shadow-lg hover:shadow-yellow-700/60 transition ease-in-out hover:scale-105 p-[1px] rounded-xl bg-gradient-to-br from-yellow-800 via-yellow-600 to-yellow-800 hover:from-yellow-700 hover:via-yellow-800 hover:to-yellow-600"
                  >
                    <div className="px-6 py-2 backdrop-blur-xl bg-black/80 rounded-xl font-bold w-full h-full flex items-center justify-center">
                      <div className="group-hover/btn:scale-100 flex items-center justify-center group-hover/btn:text-yellow-500 text-yellow-600 gap-2 text-[10px] font-mono tracking-[0.25em] uppercase">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          strokeWidth="1.8"
                          className="w-4 h-4 stroke-yellow-600 group-hover/btn:stroke-yellow-500"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456ZM16.894 20.567 16.5 21.75l-.394-1.183a2.25 2.25 0 0 0-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 0 0 1.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 0 0 1.423 1.423l1.183.394-1.183.394a2.25 2.25 0 0 0-1.423 1.423Z"
                          />
                        </svg>
                        Trace Thread
                      </div>
                    </div>
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Community Streaks & Orbital Network Box */}
      <div className="w-full bg-[#050608]/80 backdrop-blur-xl p-8 md:p-12 rounded-2xl border border-white/10 relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#D8B36A]/5 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-10 relative z-10">
          {/* Streak Details */}
          <div className="flex-1 space-y-4">
            <div className="inline-flex items-center gap-2 bg-white/5 border border-white/5 px-3.5 py-1 rounded-full">
              <Flame className="w-3.5 h-3.5 text-[#D8B36A] fill-[#D8B36A] animate-pulse" />
              <span className="text-[9px] font-mono tracking-[0.25em] text-[#D8B36A] uppercase font-bold">
                COMMUNITY MATRICES
              </span>
            </div>

            <h4 className="text-2xl md:text-3xl font-serif text-white uppercase tracking-wide">
              Orbital Reading Streak: <span className="italic font-normal text-[#F8E7C5] normal-case">{streakCount} Days</span>
            </h4>

            <p className="text-xs text-slate-400 max-w-xl leading-relaxed font-light">
              Read daily to preserve your connection to the celestial grid. Synchronizing your streak aligns your narrative node and gathers bonus collector tokens.
            </p>

            <div className="pt-6 relative">
              <button
                onClick={handleClaimStreak}
                disabled={claimedStreak}
                onMouseEnter={playHoverTick}
                className={claimedStreak 
                  ? "px-8 py-4 rounded-sm text-[11px] font-mono tracking-[0.25em] font-bold uppercase transition-all duration-300 bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 cursor-default"
                  : "streak-sync-btn"
                }
              >
                {!claimedStreak && (
                  <>
                    <LeafSVG className="icon-1" />
                    <LeafSVG className="icon-2" />
                    <LeafSVG className="icon-3" />
                    <LeafSVG className="icon-4" />
                    <LeafSVG className="icon-5" />
                  </>
                )}
                {claimedStreak ? "[ STREAK SYNCHRONIZED ]" : "SYNC ORBITAL STREAK"}
              </button>
            </div>
          </div>

          {/* Network Visual Matrix */}
          <div className="w-48 h-48 relative flex items-center justify-center flex-shrink-0">
            {/* Center Node */}
            <motion.div 
              animate={{ scale: [1, 1.08, 1] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="w-16 h-16 rounded-full border border-[#D8B36A] bg-black/80 backdrop-blur-md flex items-center justify-center z-10 shadow-[0_0_25px_rgba(216,179,106,0.3)]"
            >
              <BookOpen className="w-6 h-6 text-[#D8B36A]" />
            </motion.div>

            {/* Connecting Nodes (Hydration safe fixed math) */}
            {[0, 60, 120, 180, 240, 300].map((deg, i) => {
              const radius = 64;
              const rad = (deg * Math.PI) / 180;
              const x = Number((Math.cos(rad) * radius).toFixed(2));
              const y = Number((Math.sin(rad) * radius).toFixed(2));

              return (
                <React.Fragment key={i}>
                  <svg className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg">
                    <line 
                      x1="96" y1="96" 
                      x2={96 + x} y2={96 + y} 
                      stroke="rgba(216, 179, 106, 0.2)" 
                      strokeWidth="1"
                      strokeDasharray="2 2"
                    />
                  </svg>

                  <motion.div
                    animate={{ y: [0, Math.sin(i) * 4, 0] }}
                    transition={{ duration: 2.5 + i * 0.4, repeat: Infinity }}
                    className="absolute w-7 h-7 rounded-full border border-[#D8B36A]/30 bg-[#050608] flex items-center justify-center text-[9px] shadow-md"
                    style={{
                      transform: `translate(${x}px, ${y}px)`
                    }}
                  >
                    ✨
                  </motion.div>
                </React.Fragment>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
