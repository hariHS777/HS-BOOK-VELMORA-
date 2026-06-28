import React, { useRef, useState } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'motion/react';

interface ThreeDTiltCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  perspective?: number;
  scale?: number;
  glowColor?: string;
}

export default function ThreeDTiltCard({
  children,
  className = '',
  maxTilt = 15,
  perspective = 1000,
  scale = 1.04,
  glowColor = 'rgba(197, 160, 89, 0.15)', // Velmora Gold glow by default
}: ThreeDTiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Framer Motion motion values for 3D rotations
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Dynamic coordinates for glare effect
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);
  const glareOpacity = useMotionValue(0);

  // Smooth springs for high-performance physics-based motion
  const springConfig = { damping: 25, stiffness: 180, mass: 0.6 };
  const rotateX = useSpring(x, springConfig);
  const rotateY = useSpring(y, springConfig);
  const cardScale = useSpring(1, springConfig);
  const springGlareX = useSpring(glareX, springConfig);
  const springGlareY = useSpring(glareY, springConfig);
  const springGlareOpacity = useSpring(glareOpacity, springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;

    const el = cardRef.current;
    const rect = el.getBoundingClientRect();

    const width = rect.width;
    const height = rect.height;

    // Position of cursor relative to element
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    // Convert mouse coordinates to values between -0.5 and 0.5
    const relativeX = mouseX / width - 0.5;
    const relativeY = mouseY / height - 0.5;

    // Calculate rotation angles (X axis rotates on mouse vertical movement, Y rotates on horizontal)
    x.set(-relativeY * maxTilt);
    y.set(relativeX * maxTilt);

    // Dynamic glare coordinates (0% to 100%)
    glareX.set((mouseX / width) * 100);
    glareY.set((mouseY / height) * 100);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
    cardScale.set(scale);
    glareOpacity.set(1);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    cardScale.set(1);
    x.set(0);
    y.set(0);
    glareOpacity.set(0);
  };

  // Build the 3D transform template dynamically
  const transform = useMotionTemplate`perspective(${perspective}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(${cardScale})`;
  const glareBackground = useMotionTemplate`radial-gradient(circle at ${springGlareX}% ${springGlareY}%, ${glowColor} 0%, rgba(0,0,0,0) 65%)`;

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        transform,
      }}
      className={`relative z-10 transition-shadow duration-300 ${className} ${
        isHovered ? 'shadow-[0_20px_40px_rgba(0,0,0,0.55)] z-20' : ''
      }`}
    >
      {/* Glare Sheen Reflection Layer */}
      <motion.div
        style={{
          background: glareBackground,
          opacity: springGlareOpacity,
          pointerEvents: 'none',
        }}
        className="absolute inset-0 rounded-[inherit] z-20 mix-blend-screen transition-opacity duration-300"
      />
      
      {/* Dynamic 3D Deep Shadow Backing */}
      {isHovered && (
        <div 
          style={{
            filter: 'blur(12px)',
          }}
          className="absolute inset-0 bg-[#0A0A0A]/40 rounded-[inherit] pointer-events-none -z-10"
        />
      )}

      {/* Actual Inner Content */}
      <div className="relative z-30">
        {children}
      </div>
    </motion.div>
  );
}
