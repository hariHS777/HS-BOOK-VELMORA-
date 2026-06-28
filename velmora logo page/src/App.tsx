/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  Sparkles, 
  Volume2, 
  VolumeX, 
  X,
  ArrowRight,
  Compass,
  Globe,
  ExternalLink
} from 'lucide-react';
import { AmbientSynth } from './utils/audio';
import { FloatingBook } from './types';

// ==========================================
// PORTAL GATEWAY CONFIGURATION
// ==========================================
// Replace 'https://your-website-url.com' with your actual website URL!
// When visitors click "Enter Site", they will be projected to this destination.
const TARGET_WEBSITE_URL = 'https://your-website-url.com';

// Configure how the destination opens:
// '_blank' = Opens in a new browser tab (recommended for iframes)
// '_self'  = Redirects the current tab
const OPEN_METHOD: '_blank' | '_self' = '_blank';

// Initialize the synthetic audio device
const synth = new AmbientSynth();

export default function App() {
  // Navigation & Modal State
  const [redirectModalOpen, setRedirectModalOpen] = useState<boolean>(false);
  const [testUrl, setTestUrl] = useState<string>('https://google.com');

  // Audio state
  const [isAudioPlaying, setIsAudioPlaying] = useState<boolean>(false);
  const [audioPromptVisible, setAudioPromptVisible] = useState<boolean>(true);
  
  // Interactive coordinates for parallax
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [targetMousePos, setTargetMousePos] = useState({ x: 0, y: 0 });

  // Ref for canvas particle system
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Floating ancient books definition for depth feeling
  const [floatingBooks] = useState<FloatingBook[]>([
    { id: 1, title: "The Obsidian Codex", author: "C. Valerius", x: 12, y: 22, scale: 0.85, rotation: -12, depth: 1.5, opacity: 0.6, glowColor: "#dfba6b" },
    { id: 2, title: "Spheres of Gilded Time", author: "Lady Aurelia", x: 84, y: 15, scale: 0.9, rotation: 18, depth: 2.2, opacity: 0.7, glowColor: "#dfba6b" },
    { id: 3, title: "Runes of the Lost Aegis", author: "Mage Oron", x: 15, y: 68, scale: 0.75, rotation: -8, depth: 1.8, opacity: 0.5, glowColor: "#dfba6b" },
    { id: 4, title: "Whispers of Elden Ink", author: "Scribe Thomas", x: 78, y: 65, scale: 0.8, rotation: 14, depth: 2.5, opacity: 0.6, glowColor: "#dfba6b" },
  ]);

  // Smooth mouse interpolation
  useEffect(() => {
    let animationFrameId: number;
    const updateMouse = () => {
      setMousePos(prev => ({
        x: prev.x + (targetMousePos.x - prev.x) * 0.08,
        y: prev.y + (targetMousePos.y - prev.y) * 0.08,
      }));
      animationFrameId = requestAnimationFrame(updateMouse);
    };
    updateMouse();
    return () => cancelAnimationFrame(animationFrameId);
  }, [targetMousePos]);

  // Track real mouse events
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Normalize to range [-0.5, 0.5]
      const nx = (e.clientX / window.innerWidth) - 0.5;
      const ny = (e.clientY / window.innerHeight) - 0.5;
      setTargetMousePos({ x: nx, y: ny });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // HTML5 Canvas Particle Engine
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Particle Classes
    class GoldDust {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      alpha: number;
      speed: number;
      oscillationSpeed: number;
      oscillationRange: number;
      oscillationOffset: number;

      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height + height * 0.2; // spawn offscreen/lower half
        this.size = Math.random() * 2.2 + 0.6;
        this.vy = -(Math.random() * 0.4 + 0.15); // float up
        this.vx = (Math.random() - 0.5) * 0.15;
        this.alpha = Math.random() * 0.6 + 0.25;
        this.speed = Math.random() * 0.01 + 0.002;
        this.oscillationSpeed = Math.random() * 0.015 + 0.005;
        this.oscillationRange = Math.random() * 20 + 5;
        this.oscillationOffset = Math.random() * Math.PI * 2;
      }

      update(time: number) {
        this.y += this.vy;
        this.x += this.vx + Math.sin(time * this.oscillationSpeed + this.oscillationOffset) * 0.15;
        
        // Reset if floats off top
        if (this.y < -10) {
          this.y = height + 10;
          this.x = Math.random() * width;
          this.alpha = Math.random() * 0.6 + 0.25;
        }
      }

      draw(c: CanvasRenderingContext2D) {
        c.save();
        c.globalAlpha = this.alpha;
        c.shadowColor = '#dfba6b';
        c.shadowBlur = 6;
        
        // Create soft gold radial glow
        const grad = c.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.size * 2);
        grad.addColorStop(0, '#ffffff');
        grad.addColorStop(0.3, '#f1c40f');
        grad.addColorStop(1, 'rgba(194,156,71,0)');
        
        c.fillStyle = grad;
        c.beginPath();
        c.arc(this.x, this.y, this.size * 2, 0, Math.PI * 2);
        c.fill();
        c.restore();
      }
    }

    class MouseSpark {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      life: number;
      maxLife: number;
      color: string;

      constructor(mx: number, my: number) {
        this.x = mx;
        this.y = my;
        // Explode outward slightly
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 1.5 + 0.5;
        this.vx = Math.cos(angle) * speed;
        this.vy = Math.sin(angle) * speed - 0.3; // drift up
        this.size = Math.random() * 2.8 + 1.2;
        this.life = 1.0;
        this.maxLife = Math.random() * 40 + 20;
        this.color = Math.random() > 0.35 ? '#ffeaa7' : '#ffd56b';
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;
        this.vy += 0.008; // subtle gravity
        this.life -= 1 / this.maxLife;
      }

      draw(c: CanvasRenderingContext2D) {
        if (this.life <= 0) return;
        c.save();
        c.globalAlpha = this.life;
        c.shadowColor = '#c29c47';
        c.shadowBlur = 10;
        c.fillStyle = this.color;
        c.beginPath();
        c.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        c.fill();
        c.restore();
      }
    }

    const dustCount = Math.min(65, Math.floor((width * height) / 22000));
    const dustArray: GoldDust[] = Array.from({ length: dustCount }, () => new GoldDust());
    let sparksArray: MouseSpark[] = [];

    // Spark spawner on mouse coordinates
    let lastMouseX = 0;
    let lastMouseY = 0;
    const spawnSparks = (e: MouseEvent) => {
      // Spawn several sparks if cursor moves
      const dist = Math.hypot(e.clientX - lastMouseX, e.clientY - lastMouseY);
      if (dist > 8) {
        const count = Math.min(4, Math.floor(dist / 6));
        for (let i = 0; i < count; i++) {
          const interpX = lastMouseX + (e.clientX - lastMouseX) * (i / count);
          const interpY = lastMouseY + (e.clientY - lastMouseY) * (i / count);
          sparksArray.push(new MouseSpark(interpX, interpY));
        }
        lastMouseX = e.clientX;
        lastMouseY = e.clientY;
      }
    };

    window.addEventListener('mousemove', spawnSparks);

    // Render loop
    let time = 0;
    const render = () => {
      time++;
      ctx.clearRect(0, 0, width, height);

      // 1. Draw subtle ambient dark radial background vignette
      const bgGrad = ctx.createRadialGradient(width / 2, height / 2, 50, width / 2, height / 2, width * 0.8);
      bgGrad.addColorStop(0, 'rgba(24, 18, 10, 0.45)');
      bgGrad.addColorStop(0.5, 'rgba(8, 7, 5, 0.98)');
      bgGrad.addColorStop(1, '#000000');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // 2. Update and draw gold dust particles
      dustArray.forEach(dust => {
        dust.update(time);
        dust.draw(ctx);
      });

      // 3. Update and draw mouse sparks
      sparksArray.forEach((spark, index) => {
        spark.update();
        if (spark.life <= 0) {
          sparksArray.splice(index, 1);
        } else {
          spark.draw(ctx);
        }
      });

      animationId = requestAnimationFrame(render);
    };

    render();

    // Resize listener
    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('mousemove', spawnSparks);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  // Audio Activation handler (ONLY triggers on explicit user sound click)
  const handleToggleAudio = async () => {
    if (isAudioPlaying) {
      synth.stop();
      setIsAudioPlaying(false);
    } else {
      await synth.start();
      setIsAudioPlaying(true);
      setAudioPromptVisible(false);
    }
  };

  // Begin journey - transition/redirect with sound fix applied (no automatic audio start)
  const handleBeginJourney = () => {
    if (isAudioPlaying) {
      synth.triggerChime();
    }
    
    // Check if target website URL is configured
    if (TARGET_WEBSITE_URL && TARGET_WEBSITE_URL !== 'https://your-website-url.com') {
      window.open(TARGET_WEBSITE_URL, OPEN_METHOD);
    } else {
      // Open the dynamic gateway test overlay modal
      setRedirectModalOpen(true);
    }
  };

  return (
    <div id="velmora-container" className="relative min-h-screen bg-black text-amber-50 selection:bg-[#dfba6b] selection:text-black font-serif-luxury overflow-x-hidden">
      
      {/* 1. Cinematic Canvas Particle Layer */}
      <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-10" />

      {/* 2. Floating Soundscape Banner & Ambient Prompt */}
      {audioPromptVisible && (
        <div id="ambient-invitation" className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 max-w-[calc(100vw-2rem)] sm:max-w-sm glassmorphic-dark bg-black/90 border border-[#dfba6b]/30 p-4 rounded-lg gold-border-glow animate-fade-in transition-all duration-500 shadow-2xl">
          {/* Close button */}
          <button 
            onClick={() => setAudioPromptVisible(false)}
            className="absolute top-2.5 right-2.5 text-[#c29c47]/60 hover:text-white transition-colors p-1 rounded-full hover:bg-white/5 cursor-pointer z-10"
            aria-label="Dismiss Audio Invitation"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="flex items-start gap-3 pr-4">
            <div className="bg-[#dfba6b]/10 p-2 rounded-full border border-[#dfba6b]/40 mt-1 animate-pulse shrink-0">
              <Sparkles className="w-4 h-4 text-[#dfba6b]" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-gold-metallic">Immersive Soundscape</p>
              <p className="text-[11px] text-[#e8d08d]/80 mt-1 leading-relaxed">
                Velmora features ambient atmospheric orchestral synthesizers and delicate pentatonic wind chimes. We highly recommend activating the soundscape.
              </p>
              <button 
                id="btn-activate-audio"
                onClick={handleToggleAudio}
                className="mt-3 px-3 py-1.5 bg-[#dfba6b] hover:bg-[#ffeaa7] text-black text-[10px] font-bold uppercase tracking-[0.15em] rounded transition-all duration-300 shadow-md flex items-center gap-1 cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" />
                Enable Audio
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 3. Main Atmospheric Ambient Header */}
      <header id="main-header" className="absolute top-0 inset-x-0 z-30 flex items-center justify-between px-4 sm:px-6 md:px-12 py-6 md:py-8 pointer-events-auto">
        <div className="flex items-center gap-2 sm:gap-3 group cursor-pointer">
          <div className="relative w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center">
            <div className="absolute inset-0 rounded-full border border-[#dfba6b]/30 group-hover:border-[#dfba6b] group-hover:scale-115 transition-all duration-500" />
            <span className="text-lg sm:text-xl font-bold text-gold-metallic group-hover:text-gold-bright transition-colors duration-300">V</span>
          </div>
          <div className="flex flex-col">
            <span className="text-sm sm:text-base font-bold tracking-[0.2em] sm:tracking-[0.3em] text-gold-metallic">VELMORA</span>
            <span className="text-[8px] sm:text-[9px] tracking-[0.3em] sm:tracking-[0.4em] text-[#c29c47]/70 uppercase font-sans-clean">Gateway Portal</span>
          </div>
        </div>

        {/* Floating Controls */}
        <div className="flex items-center gap-2 sm:gap-4">
          <button 
            id="sound-control-toggle"
            onClick={handleToggleAudio}
            className="group flex items-center justify-center w-8 h-8 sm:w-auto sm:px-3 sm:py-2 bg-black/60 hover:bg-[#c29c47]/10 rounded-full border border-[#dfba6b]/20 transition-all duration-300 text-xs text-[#e8d08d] cursor-pointer"
            title="Toggle Soundscape"
          >
            {isAudioPlaying ? (
              <>
                <div className="hidden sm:flex gap-0.5 items-end h-3 px-1 mr-1.5">
                  <span className="w-0.5 h-2 bg-[#dfba6b] rounded-full animate-bounce [animation-delay:0.1s]" />
                  <span className="w-0.5 h-3 bg-[#dfba6b] rounded-full animate-bounce [animation-delay:0.3s]" />
                  <span className="w-0.5 h-1.5 bg-[#dfba6b] rounded-full animate-bounce [animation-delay:0.2s]" />
                  <span className="w-0.5 h-2.5 bg-[#dfba6b] rounded-full animate-bounce [animation-delay:0.4s]" />
                </div>
                <Volume2 className="w-3.5 h-3.5 text-[#dfba6b]" />
              </>
            ) : (
              <>
                <span className="hidden sm:inline text-[10px] tracking-widest uppercase text-[#c29c47]/60 group-hover:text-[#dfba6b] mr-1.5">Silent</span>
                <VolumeX className="w-3.5 h-3.5 text-[#c29c47]/60" />
              </>
            )}
          </button>

          <button 
            id="enter-site-top"
            onClick={handleBeginJourney}
            className="group relative overflow-hidden px-3.5 py-1.5 sm:px-5 sm:py-2 rounded-full border border-[#dfba6b] bg-black text-[10px] sm:text-[11px] font-bold tracking-[0.15em] sm:tracking-[0.25em] uppercase text-gold-metallic hover:text-black transition-colors duration-500 cursor-pointer z-30 whitespace-nowrap"
          >
            <div className="absolute inset-0 bg-[#dfba6b] transform translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out -z-10" />
            <span className="flex items-center gap-1.5 sm:gap-2">
              <span>Enter Site</span>
              <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1.5 transition-transform duration-300" />
            </span>
          </button>
        </div>
      </header>

      {/* 4. GOTHIC PARALLAX LIBRARY DECOR */}
      <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120vw] h-[120vh] bg-[radial-gradient(circle_at_center,rgba(223,186,107,0.03)_0%,rgba(0,0,0,0)_60%)] mix-blend-screen animate-pulse" />
        <div className="absolute top-0 inset-x-0 h-40 bg-gradient-to-b from-black to-transparent" />
        <div className="absolute bottom-0 inset-x-0 h-40 bg-gradient-to-t from-black to-transparent" />
      </div>

      {/* 5. VIEWPORT AREA */}
      <main id="view-intro" className="relative min-h-screen z-20 flex flex-col items-center justify-between pt-32 pb-16 px-4 md:px-12">
        
        {/* Parallax Floating Antique Books */}
        {floatingBooks.map((b) => (
          <div
            key={b.id}
            className="absolute pointer-events-none hidden lg:flex flex-col items-center justify-center transition-all duration-500 ease-out"
            style={{
              left: `${b.x}%`,
              top: `${b.y}%`,
              transform: `
                translate3d(${mousePos.x * b.depth * 35}px, ${mousePos.y * b.depth * 35}px, 0)
                rotate(${b.rotation + (mousePos.x * 12)}deg)
                scale(${b.scale})
              `,
              opacity: 0.5 + mousePos.y * 0.1, // fade response
            }}
          >
            {/* Styled realistic 3D-floating cover */}
            <div className={`w-32 h-44 rounded bg-gradient-to-br ${b.id === 1 ? 'from-amber-950/40 to-black/80' : b.id === 2 ? 'from-[#2b200b]/40 to-black/80' : b.id === 3 ? 'from-amber-950/30 to-black/90' : 'from-[#231d10]/40 to-black/90'} p-3 border-r-4 border-b-2 border-amber-950/80 shadow-[0_20px_50px_rgba(0,0,0,0.95)] flex flex-col justify-between items-center text-center relative overflow-hidden before:absolute before:inset-0 before:bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.1)_0%,transparent_60%)]`}>
              <div className="absolute inset-y-0 left-1.5 w-0.5 bg-amber-500/20" />
              <div className="w-full h-full border border-[#dfba6b]/30 p-1 flex flex-col justify-between items-center rounded-sm">
                <div className="w-4 h-4 rounded-full border border-[#dfba6b]/30 flex items-center justify-center mt-1">
                  <span className="text-[7px] text-gold-metallic">V</span>
                </div>
                <p className="text-[10px] text-gold-metallic/80 uppercase tracking-widest font-serif leading-tight font-semibold px-1">{b.title}</p>
                <p className="text-[8px] text-[#c29c47]/60 uppercase tracking-widest font-sans-clean">{b.author}</p>
              </div>
            </div>
            <div className="w-28 h-2 bg-amber-500/10 blur-md rounded-full mt-3 animate-pulse" />
          </div>
        ))}

        {/* CENTRAL GATES & LOGO CONTAINER */}
        <div 
          id="central-portal-zone"
          className="w-full max-w-4xl flex flex-col items-center text-center my-auto relative z-20"
        >
          
          {/* PORTAL RING & EMBLEM CONTAINER */}
          <div 
            className="relative w-72 h-72 sm:w-80 sm:h-80 md:w-96 md:h-96 flex items-center justify-center mb-8 select-none"
            style={{
              transform: `translate3d(${mousePos.x * 15}px, ${mousePos.y * 15}px, 0)`
            }}
          >
            {/* Portal Ring Backdrops (Double Layer Counter Rotating) */}
            <div className="absolute inset-0 rounded-full border-2 border-dashed border-[#dfba6b]/15 animate-rotate-cw pointer-events-none" />
            <div className="absolute inset-4 rounded-full border border-double border-[#dfba6b]/10 animate-rotate-ccw pointer-events-none" />
            
            {/* Outer Runic Magic Gold Portal */}
            <div className="absolute inset-8 rounded-full border border-[#dfba6b]/20 gold-glow animate-portal opacity-80 flex items-center justify-center pointer-events-none">
              <svg className="absolute w-full h-full opacity-40 animate-rotate-cw" viewBox="0 0 100 100">
                <defs>
                  <path id="ring-path" d="M 50,50 m -40,0 a 40,40 0 1,1 80,0 a 40,40 0 1,1 -80,0" fill="none" />
                </defs>
                <text className="fill-[#dfba6b] text-[4px] tracking-[0.25em] uppercase font-serif-luxury">
                  <textPath href="#ring-path">
                    • KNOWLEDGE • STORYTELLING • COGNITIVE REVELATION • SCRIBES OF IMMORTALITY •
                  </textPath>
                </text>
              </svg>
            </div>

            {/* Inner Portal Light Core */}
            <div className="absolute w-64 h-64 rounded-full bg-gradient-to-b from-[#dfba6b]/10 via-[#dfba6b]/5 to-transparent blur-3xl pointer-events-none animate-pulse" />

            {/* STUNNING ANIMATED BRAND LOGO (EXACT CUSTOM IMAGE WITH LUXURY EFFECTS) */}
            <div className="absolute inset-0 flex items-center justify-center z-10 filter drop-shadow-[0_15px_30px_rgba(0,0,0,0.95)]">
              <div className="relative group w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 flex items-center justify-center transition-all duration-700 ease-out hover:scale-105">
                
                {/* Luxury Gold/Bronze Aura Backlight */}
                <div className="absolute inset-4 rounded-full bg-radial from-[#dfba6b]/25 via-transparent to-transparent opacity-80 blur-2xl group-hover:opacity-100 group-hover:scale-110 transition-all duration-700 pointer-events-none" />
                
                {/* Outer spinning gold ring orbit */}
                <div className="absolute -inset-1 rounded-full border border-dashed border-[#dfba6b]/25 animate-rotate-cw pointer-events-none opacity-50 group-hover:opacity-100 group-hover:scale-102 transition-all duration-700" />
                <div className="absolute -inset-3 rounded-full border border-double border-[#dfba6b]/15 animate-rotate-ccw pointer-events-none opacity-30 group-hover:opacity-75 transition-all duration-700" />

                {/* Primary exact user logo image */}
                <div className="relative w-56 h-56 sm:w-64 sm:h-64 md:w-72 md:h-72 rounded-full overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.95)] border border-[#dfba6b]/35 bg-black/40 backdrop-blur-sm">
                  <img 
                    src="https://res.cloudinary.com/dpqi36toh/image/upload/v1782619498/ChatGPT_Image_Jun_27_2026_02_44_37_PM_avmxl1.png"
                    alt="V Emblem Logo"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover rounded-full select-none transform transition-all duration-1000 group-hover:scale-110"
                  />
                  
                  {/* Metallic/Glass Sweep Shimmer effect */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent translate-x-[-100%] translate-y-[-100%] group-hover:translate-x-[100%] group-hover:translate-y-[100%] transition-transform duration-1000 ease-out pointer-events-none" />
                  
                  {/* Subtle warm center glow overlay */}
                  <div className="absolute inset-0 bg-radial from-[#dfba6b]/5 via-transparent to-transparent mix-blend-color-dodge opacity-60 pointer-events-none" />
                </div>

                {/* Golden orbital particle gems floating on hover */}
                <div className="absolute -top-2 left-1/4 w-1.5 h-1.5 bg-[#dfba6b] rounded-full shadow-[0_0_10px_#dfba6b] animate-ping opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute -bottom-2 right-1/4 w-2 h-2 bg-[#dfba6b] rounded-full shadow-[0_0_10px_#dfba6b] animate-bounce opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-150" />
              </div>
            </div>

            {/* Magical Sparkles rising from the logo base */}
            <div className="absolute bottom-12 w-32 h-20 pointer-events-none overflow-hidden flex justify-center z-20">
              <div className="absolute w-1 h-1 bg-[#dfba6b] rounded-full animate-sparkle-fast top-12 left-6" />
              <div className="absolute w-1.5 h-1.5 bg-[#dfba6b] rounded-full animate-sparkle-slow top-4 left-14" />
              <div className="absolute w-1 h-1 bg-white rounded-full animate-sparkle-fast top-8 right-8" />
              <div className="absolute w-2 h-2 bg-[#ffd56b]/40 rounded-full animate-pulse top-10 right-16 blur-[1px]" />
            </div>
          </div>

          {/* TYPOGRAPHY SECTION */}
          <div 
            id="cinematic-title-box"
            className="space-y-4 px-4"
            style={{
              transform: `translate3d(${mousePos.x * -8}px, ${mousePos.y * -8}px, 0)`
            }}
          >
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-[0.3em] sm:tracking-[0.45em] text-gold-metallic select-none transition-all duration-700 hover:tracking-[0.52em]">
              VELMORA
            </h1>
            
            <p className="text-[10px] md:text-xs tracking-[0.4em] sm:tracking-[0.6em] text-gold-metallic/70 uppercase font-sans-clean">
              BOOKS. AUTHORS. TIMELESS LEGACIES.
            </p>

            {/* Ornamental Gold Divider */}
            <div className="flex items-center justify-center gap-4 py-2 opacity-80">
              <span className="w-16 h-px bg-gradient-to-r from-transparent to-[#c29c47]" />
              <div className="w-2.5 h-2.5 rotate-45 border border-[#dfba6b] flex items-center justify-center">
                <div className="w-1 h-1 bg-[#dfba6b]" />
              </div>
              <span className="w-16 h-px bg-gradient-to-l from-transparent to-[#c29c47]" />
            </div>

            <p className="text-sm md:text-base font-light italic tracking-widest text-[#e8d08d]/90 font-garamond max-w-xl mx-auto px-4 leading-relaxed">
              Step into a premium digital archive transmuting human stories into timeless digital stardust.
            </p>

            <button 
              id="btn-discover-center"
              onClick={handleBeginJourney}
              className="mt-8 group relative overflow-hidden px-8 py-3 rounded-full border border-[#dfba6b]/70 bg-black text-xs font-bold tracking-[0.3em] uppercase text-[#dfba6b] hover:text-black transition-all duration-500 cursor-pointer shadow-[0_10px_25px_rgba(194,156,71,0.1)] hover:shadow-[0_15px_30px_rgba(194,156,71,0.25)] hover:border-[#dfba6b]"
            >
              <div className="absolute inset-0 bg-[#dfba6b] transform translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out -z-10" />
              <span className="flex items-center justify-center gap-2">
                <span>ENTER SITE</span>
                <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1.5 transition-transform duration-300" />
              </span>
            </button>
          </div>

        </div>

        {/* HIGHLY LUXURIOUS CLEAN FOOTER */}
        <footer className="w-full text-center mt-16 space-y-3 z-20">
          <p className="text-xs md:text-sm font-garamond italic tracking-widest text-[#e8d08d]/70 max-w-xl mx-auto px-4">
            "A room without books is like a body without a soul."
          </p>
          <p className="text-[10px] tracking-[0.3em] text-[#c29c47]/50 uppercase font-sans-clean font-semibold">
            — CICERO
          </p>
          <p className="text-[8px] tracking-[0.3em] text-white/25 uppercase font-sans-clean pt-4">
            VELMORA ARCHIVE © 2026 • ALL RIGHTS RESERVED
          </p>
        </footer>

      </main>

      {/* 6. Portal Redirect Setup Modal */}
      {redirectModalOpen && (
        <div id="portal-setup-modal" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in">
          <div className="relative w-full max-w-lg glassmorphic-dark bg-[#0c0a07] border border-[#dfba6b]/40 rounded-xl p-6 sm:p-8 gold-border-glow shadow-2xl space-y-6">
            
            {/* Close Button */}
            <button 
              onClick={() => setRedirectModalOpen(false)}
              className="absolute top-4 right-4 text-[#c29c47]/60 hover:text-white transition-colors p-1.5 rounded-full hover:bg-white/5 cursor-pointer"
              aria-label="Close Portal"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Icon & Title */}
            <div className="flex flex-col items-center text-center space-y-2">
              <div className="bg-[#dfba6b]/10 p-3 rounded-full border border-[#dfba6b]/30 animate-pulse">
                <Compass className="w-8 h-8 text-[#dfba6b]" />
              </div>
              <h3 className="text-xl font-bold tracking-[0.2em] text-gold-metallic uppercase font-serif-luxury">Portal Gateway Ready</h3>
              <p className="text-xs text-[#e8d08d]/70 max-w-sm leading-relaxed">
                Your immersive front entrance is active. To connect your actual website permanently, update the <code className="text-[#dfba6b] font-mono px-1 py-0.5 bg-black/40 border border-white/5 rounded">TARGET_WEBSITE_URL</code> constant inside <code className="text-[#dfba6b] font-mono px-1 py-0.5 bg-black/40 border border-white/5 rounded">src/App.tsx</code>.
              </p>
            </div>

            {/* Separator */}
            <div className="flex items-center gap-3 opacity-60">
              <span className="w-full h-px bg-gradient-to-r from-transparent to-[#c29c47]/30" />
              <span className="text-[10px] tracking-widest text-[#c29c47]/60 uppercase font-sans-clean shrink-0">Test Destination</span>
              <span className="w-full h-px bg-gradient-to-l from-transparent to-[#c29c47]/30" />
            </div>

            {/* Test Input Form */}
            <div className="space-y-3">
              <p className="text-[11px] text-stone-400 font-sans-clean leading-relaxed uppercase text-center">
                Type any URL below to test projecting through the gateway now:
              </p>
              
              <div className="flex flex-col sm:flex-row gap-2">
                <div className="relative flex-1">
                  <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#c29c47]/50">
                    <Globe className="w-4 h-4" />
                  </div>
                  <input 
                    type="url"
                    value={testUrl}
                    onChange={(e) => setTestUrl(e.target.value)}
                    placeholder="https://example.com"
                    className="w-full pl-10 pr-4 py-3 bg-black/95 border border-[#dfba6b]/30 rounded-lg text-sm text-[#e8d08d] placeholder-stone-600 focus:outline-none focus:border-[#dfba6b] focus:ring-1 focus:ring-[#dfba6b] transition-all duration-300 font-sans-clean"
                  />
                </div>
                
                <button 
                  onClick={() => {
                    if (testUrl.trim()) {
                      window.open(testUrl.startsWith('http') ? testUrl : `https://${testUrl}`, '_blank');
                    }
                  }}
                  className="px-5 py-3 bg-[#dfba6b] hover:bg-[#ffeaa7] text-black text-xs font-bold uppercase tracking-[0.15em] rounded-lg transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-md shrink-0"
                >
                  <span>Project</span>
                  <ExternalLink className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Instructions list */}
            <div className="bg-black/50 border border-[#dfba6b]/15 p-4 rounded-lg space-y-2 text-[11px] leading-relaxed text-[#e8d08d]/80 font-sans-clean">
              <span className="font-bold text-[9px] text-[#dfba6b] uppercase block tracking-widest">Configuration Quickstart:</span>
              <p>1. Open <code className="text-white bg-white/5 px-1 py-0.5 rounded">src/App.tsx</code> in your code editor.</p>
              <p>2. Locate the variable <code className="text-white bg-white/5 px-1 py-0.5 rounded">TARGET_WEBSITE_URL</code> near the top of the file.</p>
              <p>3. Replace the placeholder URL with your main website link.</p>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
