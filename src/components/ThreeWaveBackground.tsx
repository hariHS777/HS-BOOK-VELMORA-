"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

export default function ThreeWaveBackground() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const width = container.clientWidth;
    const height = container.clientHeight;

    const isMobile = typeof window !== "undefined" && window.innerWidth < 768;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: !isMobile, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1 : 2));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    // Scene
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x050608, 0.015);

    // Camera
    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 100);
    camera.position.set(0, 0, 25);

    // Light
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0xd8b36a, 2, 50);
    pointLight.position.set(0, 5, 10);
    scene.add(pointLight);

    // Create Infinity Wave Geometry
    // We'll create multiple ribbons of lines.
    const ribbonCount = isMobile ? 3 : 5;
    const linesPerRibbon = isMobile ? 4 : 8;
    const segmentCount = isMobile ? 120 : 200;
    const ribbons: THREE.Line[] = [];

    // Colors: Blend gold (#d8b36a) to soft blue (#a7d8ff) and white (#f5f8ff)
    const colors = [
      new THREE.Color(0xd8b36a), // gold
      new THREE.Color(0xf5f8ff), // white
      new THREE.Color(0xa7d8ff), // blue
      new THREE.Color(0xf8e7c5), // primary glow
      new THREE.Color(0xd8b36a),
    ];

    for (let r = 0; r < ribbonCount; r++) {
      const color = colors[r % colors.length];

      for (let l = 0; l < linesPerRibbon; l++) {
        const geometry = new THREE.BufferGeometry();
        const positions = new Float32Array(segmentCount * 3);
        geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

        // Glassy/glowing material
        const material = new THREE.LineBasicMaterial({
          color: color,
          transparent: true,
          opacity: 0.15 + (1 - l / linesPerRibbon) * 0.45,
          blending: THREE.AdditiveBlending,
          linewidth: 1, // WebGL ignored in some browsers, but good fallback
        });

        const line = new THREE.Line(geometry, material);
        scene.add(line);
        ribbons.push(line);
      }
    }

    // Stars Background
    const starsCount = isMobile ? 250 : 800;
    const starsGeometry = new THREE.BufferGeometry();
    const starsPositions = new Float32Array(starsCount * 3);
    const starsSpeeds = new Float32Array(starsCount);

    for (let i = 0; i < starsCount; i++) {
      starsPositions[i * 3] = (Math.random() - 0.5) * 80;
      starsPositions[i * 3 + 1] = (Math.random() - 0.5) * 80;
      starsPositions[i * 3 + 2] = (Math.random() - 0.5) * 60;
      starsSpeeds[i] = 0.02 + Math.random() * 0.05;
    }

    starsGeometry.setAttribute("position", new THREE.BufferAttribute(starsPositions, 3));
    const starsMaterial = new THREE.PointsMaterial({
      color: 0xf5f8ff,
      size: 0.06,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending,
    });
    const starField = new THREE.Points(starsGeometry, starsMaterial);
    scene.add(starField);

    // Mouse Interaction state
    let targetMouseX = 0;
    let targetMouseY = 0;
    let mouseX = 0;
    let mouseY = 0;

    const handleMouseMove = (event: MouseEvent) => {
      targetMouseX = (event.clientX / window.innerWidth - 0.5) * 4;
      targetMouseY = (event.clientY / window.innerHeight - 0.5) * 4;
    };

    if (!isMobile) {
      window.addEventListener("mousemove", handleMouseMove);
    }

    // Scroll state
    let scrollY = 0;
    const handleScroll = () => {
      scrollY = window.scrollY;
    };
    window.addEventListener("scroll", handleScroll);

    // Resize Handler
    const handleResize = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    // Animation Loop
    let clock = new THREE.Clock();
    let animationFrameId: number;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();

      // Smooth mouse tracking
      mouseX += (targetMouseX - mouseX) * 0.05;
      mouseY += (targetMouseY - mouseY) * 0.05;

      // Camera responds to scroll and mouse
      camera.position.x = mouseX * 2;
      camera.position.y = mouseY * 2 - (scrollY * 0.015);
      camera.lookAt(0, -scrollY * 0.015, 0);

      // Animate Star Field slowly
      const positions = starField.geometry.attributes.position.array as Float32Array;
      for (let i = 0; i < starsCount; i++) {
        // Move stars forward
        positions[i * 3 + 2] += starsSpeeds[i];
        if (positions[i * 3 + 2] > 30) {
          positions[i * 3 + 2] = -30;
        }
      }
      starField.geometry.attributes.position.needsUpdate = true;

      // Update Ribbon Vertices
      let lineIndex = 0;
      for (let r = 0; r < ribbonCount; r++) {
        // Calculate dynamic properties for each ribbon
        const ribbonOffset = r * 0.4;

        for (let l = 0; l < linesPerRibbon; l++) {
          const line = ribbons[lineIndex++];
          if (!line) continue;

          const positions = line.geometry.attributes.position.array as Float32Array;
          const lineOffset = l * 0.05;

          for (let i = 0; i < segmentCount; i++) {
            const t = (i / segmentCount) * Math.PI * 2;
            
            // Lemniscate of Bernoulli (Infinity Wave shape)
            const scale = 14 + Math.sin(elapsedTime * 0.2 + ribbonOffset) * 2;
            const denom = 1 + Math.pow(Math.sin(t), 2);
            
            let x = (scale * Math.cos(t)) / denom;
            let y = (scale * Math.sin(t) * Math.cos(t)) / denom;
            
            // Add waves/ripples
            const wave1 = Math.sin(t * 4 + elapsedTime * 1.5 + ribbonOffset) * 1.2;
            const wave2 = Math.cos(t * 8 - elapsedTime * 0.8 + lineOffset) * 0.6;
            
            // Combine coordinates with camera scroll reaction
            x += Math.sin(elapsedTime * 0.1 + ribbonOffset) * 0.5;
            y += wave1 + wave2;
            
            // Z coordinate creates the 3D ripple
            let z = Math.sin(t * 5 + elapsedTime * 2.0) * 3 + Math.cos(t * 3 - elapsedTime) * 2;
            
            // Mouse gravity attraction / spotlight ripple
            const dx = x - mouseX * 3;
            const dy = y - mouseY * 3;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 8) {
              const force = (8 - dist) / 8;
              z += Math.sin(elapsedTime * 5) * force * 1.5;
              y += Math.cos(elapsedTime * 5) * force * 0.5;
            }

            positions[i * 3] = x;
            positions[i * 3 + 1] = y;
            positions[i * 3 + 2] = z;
          }

          line.geometry.attributes.position.needsUpdate = true;
        }
      }

      renderer.render(scene, camera);
    };

    animate();

    // Clean up
    return () => {
      cancelAnimationFrame(animationFrameId);
      if (!isMobile) {
        window.removeEventListener("mousemove", handleMouseMove);
      }
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      try {
        container.removeChild(renderer.domElement);
      } catch(e) {}
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-0 overflow-hidden bg-[#050608]"
    />
  );
}
