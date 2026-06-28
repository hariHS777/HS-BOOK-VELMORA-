"use client";

import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

export default function ThreeDBackground() {
  const [windowSize, setWindowSize] = useState({ width: 1200, height: 800 });
  const [particles, setParticles] = useState<Array<{
    id: number;
    x: number;
    y: number;
    size: number;
    opacity: number;
    depth: number;
    speedX: number;
    speedY: number;
    rotation: number;
    rotationSpeed: number;
    type: "dust" | "spark" | "star";
  }>>([]);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 40, stiffness: 120, mass: 1 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const layer1X = useTransform(smoothX, [-0.5, 0.5], [-35, 35]);
  const layer1Y = useTransform(smoothY, [-0.5, 0.5], [-35, 35]);

  const layer2X = useTransform(smoothX, [-0.5, 0.5], [-18, 18]);
  const layer2Y = useTransform(smoothY, [-0.5, 0.5], [-18, 18]);

  const layer3X = useTransform(smoothX, [-0.5, 0.5], [-8, 8]);
  const layer3Y = useTransform(smoothY, [-0.5, 0.5], [-8, 8]);

  const glowX = useTransform(smoothX, [-0.5, 0.5], [-50, 50]);
  const glowY = useTransform(smoothY, [-0.5, 0.5], [-50, 50]);

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    };
    handleResize();
    window.addEventListener("resize", handleResize);

    const isMobile = window.innerWidth < 768;
    const particleCount = isMobile ? 15 : 45;

    const initialParticles = Array.from({ length: particleCount }, (_, i) => {
      const depth = Math.floor(Math.random() * 3) + 1;
      const sizeMultiplier = depth === 1 ? 1.5 : depth === 2 ? 1.0 : 0.6;
      return {
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: (Math.random() * 3 + 1.5) * sizeMultiplier,
        opacity: Math.random() * 0.4 + 0.1,
        depth,
        speedX: (Math.random() - 0.5) * 0.08,
        speedY: (Math.random() - 0.5) * 0.08,
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 0.5,
        type: (i % 8 === 0 ? "spark" : i % 5 === 0 ? "star" : "dust") as "dust" | "spark" | "star",
      };
    });
    setParticles(initialParticles);

    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const normX = e.clientX / innerWidth - 0.5;
      const normY = e.clientY / innerHeight - 0.5;
      mouseX.set(normX);
      mouseY.set(normY);
    };

    if (!isMobile) {
      window.addEventListener("mousemove", handleMouseMove);
    }

    let animationId: number;
    const tick = () => {
      setParticles(prev =>
        prev.map(p => {
          let nextX = p.x + p.speedX;
          let nextY = p.y + p.speedY;

          if (nextX < 0) nextX = 100;
          if (nextX > 100) nextX = 0;
          if (nextY < 0) nextY = 100;
          if (nextY > 100) nextY = 0;

          return {
            ...p,
            x: nextX,
            y: nextY,
            rotation: (p.rotation + p.rotationSpeed) % 360,
          };
        })
      );
      animationId = requestAnimationFrame(tick);
    };
    animationId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("resize", handleResize);
      if (!isMobile) {
        window.removeEventListener("mousemove", handleMouseMove);
      }
      cancelAnimationFrame(animationId);
    };
  }, [mouseX, mouseY]);

  const nearParticles = particles.filter(p => p.depth === 1);
  const midParticles = particles.filter(p => p.depth === 2);
  const farParticles = particles.filter(p => p.depth === 3);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0 bg-[#060606]">
      <div 
        className="absolute inset-0 opacity-[0.03]" 
        style={{
          backgroundImage: `radial-gradient(circle, #C5A059 1px, transparent 1px)`,
          backgroundSize: "24px 24px",
        }}
      />

      <motion.div
        style={{
          x: glowX,
          y: glowY,
          background: "radial-gradient(circle, rgba(197, 160, 89, 0.06) 0%, rgba(197, 160, 89, 0) 70%)",
        }}
        className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full blur-3xl"
      />
      <motion.div
        style={{
          x: useTransform(glowX, (v) => -v * 1.2),
          y: useTransform(glowY, (v) => -v * 1.2),
          background: "radial-gradient(circle, rgba(40, 30, 80, 0.15) 0%, rgba(0,0,0,0) 70%)",
        }}
        className="absolute bottom-1/4 right-1/4 w-[700px] h-[700px] rounded-full blur-3xl"
      />

      <motion.div style={{ x: layer3X, y: layer3Y }} className="absolute inset-0">
        {farParticles.map(p => (
          <div
            key={p.id}
            className="absolute rounded-full"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              opacity: p.opacity,
              backgroundColor: p.type === "spark" ? "#C5A059" : "#ffffff",
              boxShadow: p.type === "spark" ? "0 0 6px #C5A059" : "none",
              transform: `rotate(${p.rotation}deg)`,
            }}
          />
        ))}
      </motion.div>

      <motion.div style={{ x: layer2X, y: layer2Y }} className="absolute inset-0">
        {midParticles.map(p => (
          <div
            key={p.id}
            className="absolute"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              opacity: p.opacity * 0.8,
              transform: `rotate(${p.rotation}deg)`,
            }}
          >
            {p.type === "star" ? (
              <svg viewBox="0 0 24 24" className="w-full h-full fill-[#C5A059] filter drop-shadow-[0_0_2px_#C5A059]">
                <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5Z" />
              </svg>
            ) : (
              <div 
                className="w-full h-full rounded-full" 
                style={{
                  backgroundColor: p.type === "spark" ? "#C5A059" : "#8E8E8E",
                  boxShadow: p.type === "spark" ? "0 0 4px #C5A059" : "none",
                }}
              />
            )}
          </div>
        ))}
      </motion.div>

      <motion.div style={{ x: layer1X, y: layer1Y }} className="absolute inset-0">
        {nearParticles.map(p => (
          <div
            key={p.id}
            className="absolute"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: `${p.size * 1.5}px`,
              height: `${p.size * 1.5}px`,
              opacity: p.opacity * 0.9,
              transform: `rotate(${p.rotation}deg)`,
            }}
          >
            {p.id % 12 === 0 ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="#C5A059" strokeWidth="1" className="w-8 h-8 opacity-25">
                <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2zM22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
              </svg>
            ) : (
              <div 
                className="w-full h-full rounded-full" 
                style={{
                  backgroundColor: "#C5A059",
                  boxShadow: "0 0 8px #C5A059",
                }}
              />
            )}
          </div>
        ))}
      </motion.div>
    </div>
  );
}
