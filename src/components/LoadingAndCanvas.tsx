"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function LoadingAndCanvas() {
  const [loading, setLoading] = useState(true);
  const [loadProgress, setLoadProgress] = useState(0);
  const [activeFrame, setActiveFrame] = useState(1);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const totalFrames = 382;

  // 1. Preload 382 Images into memory
  useEffect(() => {
    let loadedCount = 0;
    const loadedImages: HTMLImageElement[] = [];

    for (let i = 1; i <= totalFrames; i++) {
      const img = new Image();
      // Format number to 4 digits: e.g., 0001, 0024, 0240
      const frameStr = String(i).padStart(4, "0");
      img.src = `/hari new image/${frameStr}.jpg`;

      img.onload = () => {
        loadedCount++;
        setLoadProgress(Math.floor((loadedCount / totalFrames) * 100));

        if (loadedCount === totalFrames) {
          // All images preloaded
          setTimeout(() => {
            setLoading(false);
          }, 1500); // Allow loading animation to complete transition
        }
      };

      img.onerror = () => {
        // Handle error gracefully, increment counter so we don't block forever
        loadedCount++;
        setLoadProgress(Math.floor((loadedCount / totalFrames) * 100));
        if (loadedCount === totalFrames) {
          setTimeout(() => {
            setLoading(false);
          }, 1500);
        }
      };

      loadedImages.push(img);
    }

    imagesRef.current = loadedImages;
  }, []);

  // 2. Render sequence to canvas on scroll
  useEffect(() => {
    if (loading) return;

    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) return;

      const scrollFraction = scrollTop / docHeight;
      // Map scroll progress (0 to 1) to frame index (0 to 239)
      const frameIndex = Math.min(
        totalFrames - 1,
        Math.floor(scrollFraction * totalFrames)
      );

      setActiveFrame(frameIndex + 1);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    // Initialize first frame
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [loading]);

  // 3. Draw onto Canvas with responsive scaling (cover/contain aspect)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = imagesRef.current[activeFrame - 1];
    if (!img || !img.complete) return;

    // Set canvas dimensions to parent container client size
    const width = window.innerWidth;
    const height = window.innerHeight;

    // Set canvas internal resolution to screen size (high performance scaling)
    canvas.width = width;
    canvas.height = height;

    // Draw image scaling to cover the full viewport
    const imgRatio = img.width / img.height;
    const canvasRatio = width / height;

    let drawWidth = width;
    let drawHeight = height;
    let offsetX = 0;
    let offsetY = 0;

    if (canvasRatio > imgRatio) {
      drawHeight = width / imgRatio;
      offsetY = (height - drawHeight) / 2;
    } else {
      drawWidth = height * imgRatio;
      offsetX = (width - drawWidth) / 2;
    }

    ctx.clearRect(0, 0, width, height);
    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
  }, [activeFrame, loading]);

  // Handle Resize
  useEffect(() => {
    const handleResize = () => {
      // Force repaint canvas on window resize
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      const img = imagesRef.current[activeFrame - 1];
      if (img && img.complete) {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        const imgRatio = img.width / img.height;
        const canvasRatio = canvas.width / canvas.height;
        let drawWidth = canvas.width;
        let drawHeight = canvas.height;
        let offsetX = 0;
        let offsetY = 0;
        if (canvasRatio > imgRatio) {
          drawHeight = canvas.width / imgRatio;
          offsetY = (canvas.height - drawHeight) / 2;
        } else {
          drawWidth = canvas.height * imgRatio;
          offsetX = (canvas.width - drawWidth) / 2;
        }
        ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [activeFrame]);

  // Loading Screens Animations
  return (
    <>
      <AnimatePresence>
        {loading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050608] select-none"
          >
            {/* Tiny Glowing Particles Floating Background */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-40">
              <div className="absolute w-[3px] h-[3px] rounded-full bg-[#D8B36A] top-[20%] left-[15%] animate-ping" />
              <div className="absolute w-[2px] h-[2px] rounded-full bg-[#F5F8FF] top-[30%] left-[75%] animate-pulse" />
              <div className="absolute w-[4px] h-[4px] rounded-full bg-[#A7D8FF] top-[75%] left-[25%] animate-ping delay-1000" />
              <div className="absolute w-[2px] h-[2px] rounded-full bg-[#D8B36A] top-[60%] left-[80%] animate-pulse delay-75" />
            </div>

            {/* Glowing Golden Line / Infinity Symbol Morphing */}
            <div className="relative flex flex-col items-center justify-center h-48 w-full max-w-md">
              {/* Dynamic Path Morphing using SVG */}
              <svg className="w-64 h-32 overflow-visible" viewBox="0 0 200 100">
                {/* Golden Line morphs into Infinity Symbol */}
                <motion.path
                  d="M 10 50 Q 50 10 100 50 T 190 50" // simple wave path
                  fill="none"
                  stroke="#D8B36A"
                  strokeWidth="2"
                  strokeLinecap="round"
                  animate={{
                    d: [
                      "M 10 50 Q 50 10 100 50 T 190 50", // Wave
                      "M 50 50 C 50 20, 95 20, 95 50 C 95 80, 140 80, 140 50 C 140 20, 95 20, 95 50 C 95 80, 50 80, 50 50 Z", // Infinity Symbol
                      "M 50 25 L 95 20 L 95 80 L 50 75 Z M 150 25 L 105 20 L 105 80 L 150 75 Z" // Morphed Book shape pages outline
                    ]
                  }}
                  transition={{
                    duration: 4,
                    times: [0, 0.45, 0.9],
                    repeat: Infinity,
                    repeatType: "reverse",
                    ease: "easeInOut"
                  }}
                  style={{
                    filter: "drop-shadow(0 0 8px rgba(216, 179, 106, 0.8))"
                  }}
                />
              </svg>

              {/* Logo Typography reveal */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 1.5 }}
                className="text-center mt-4"
              >
                <h1 className="font-serif text-2xl tracking-[0.3em] font-semibold text-[#F5F8FF] uppercase">
                  BOOKVERSE <span className="text-[#D8B36A] font-light">INFINITY</span>
                </h1>
                <p className="text-[9px] tracking-[0.25em] text-[#F5F8FF]/40 uppercase mt-2">
                  System Booting // Alignment Progress: {loadProgress}%
                </p>
              </motion.div>
            </div>

            {/* Circular Glowing Progress ring */}
            <div className="absolute bottom-16 flex items-center justify-center w-24 h-24">
              <svg className="w-12 h-12 transform -rotate-90">
                <circle
                  cx="24"
                  cy="24"
                  r="20"
                  stroke="rgba(255, 255, 255, 0.05)"
                  strokeWidth="2"
                  fill="transparent"
                />
                <motion.circle
                  cx="24"
                  cy="24"
                  r="20"
                  stroke="#D8B36A"
                  strokeWidth="2"
                  fill="transparent"
                  strokeDasharray="125"
                  strokeDashoffset={125 - (125 * loadProgress) / 100}
                  transition={{ ease: "easeInOut" }}
                />
              </svg>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* GPU Accelerated Image Sequence Canvas background */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 w-full h-full pointer-events-none z-0 overflow-hidden bg-[#050608]"
        style={{
          opacity: loading ? 0 : 0.82, // subtle blend mode look
          mixBlendMode: "lighten",
          willChange: "transform",
        }}
      />
    </>
  );
}
