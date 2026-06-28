"use client";

import { useEffect, useRef, useState } from "react";

export function useAudio() {
  const [ambientPlaying, setAmbientPlaying] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  
  // Ambient Sound nodes
  const ambientOscsRef = useRef<OscillatorNode[]>([]);
  const ambientGainRef = useRef<GainNode | null>(null);
  const filterNodeRef = useRef<BiquadFilterNode | null>(null);

  // Initialize Audio Context on user gesture
  const initAudio = () => {
    if (!audioCtxRef.current) {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      audioCtxRef.current = new AudioContextClass();
    }
    if (audioCtxRef.current.state === "suspended") {
      audioCtxRef.current.resume();
    }
  };

  // Play subtle metallic hover tick
  const playHoverTick = () => {
    try {
      initAudio();
      const ctx = audioCtxRef.current;
      if (!ctx || ctx.state === "suspended") return;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = "sine";
      // Subtle high metallic tick frequency
      osc.frequency.setValueAtTime(1200, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(800, ctx.currentTime + 0.05);

      gain.gain.setValueAtTime(0.015, ctx.currentTime); // very quiet, elegant tick
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.05);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.06);
    } catch (e) {
      console.warn("Hover tick failed:", e);
    }
  };

  // Play warm metallic click
  const playClick = () => {
    try {
      initAudio();
      const ctx = audioCtxRef.current;
      if (!ctx || ctx.state === "suspended") return;

      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      osc1.type = "triangle";
      osc1.frequency.setValueAtTime(150, ctx.currentTime);
      osc1.frequency.exponentialRampToValueAtTime(60, ctx.currentTime + 0.15);

      osc2.type = "sine";
      osc2.frequency.setValueAtTime(450, ctx.currentTime);
      osc2.frequency.exponentialRampToValueAtTime(150, ctx.currentTime + 0.1);

      gain.gain.setValueAtTime(0.06, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.25);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(600, ctx.currentTime);

      osc1.connect(filter);
      osc2.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc1.start();
      osc2.start();
      osc1.stop(ctx.currentTime + 0.3);
      osc2.stop(ctx.currentTime + 0.3);
    } catch (e) {
      console.warn("Click sound failed:", e);
    }
  };

  // Toggle Ambient Luxury Pad
  const toggleAmbient = () => {
    try {
      initAudio();
      const ctx = audioCtxRef.current;
      if (!ctx) return;

      if (ambientPlaying) {
        // Fade out
        if (ambientGainRef.current) {
          ambientGainRef.current.gain.linearRampToValueAtTime(0, ctx.currentTime + 1.5);
          setTimeout(() => {
            ambientOscsRef.current.forEach(osc => {
              try { osc.stop(); } catch(e) {}
            });
            ambientOscsRef.current = [];
            setAmbientPlaying(false);
          }, 1600);
        }
      } else {
        // Fade in Ambient Pad
        const filter = ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.setValueAtTime(180, ctx.currentTime);
        filterNodeRef.current = filter;

        const mainGain = ctx.createGain();
        mainGain.gain.setValueAtTime(0, ctx.currentTime);
        mainGain.gain.linearRampToValueAtTime(0.12, ctx.currentTime + 2.0); // Safe, quiet level
        ambientGainRef.current = mainGain;

        // Create 3 detuned oscillators for thick luxury analog synth pad
        const freqs = [65.41, 98.00, 130.81]; // C2, G2, C3 chords
        const oscs: OscillatorNode[] = [];

        freqs.forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          osc.type = "sawtooth";
          osc.frequency.setValueAtTime(freq + (Math.random() - 0.5) * 0.5, ctx.currentTime);
          
          // Detune slightly over time using a slow LFO simulation or random periodic values
          osc.connect(filter);
          osc.start();
          oscs.push(osc);
        });

        filter.connect(mainGain);
        mainGain.connect(ctx.destination);
        ambientOscsRef.current = oscs;
        setAmbientPlaying(true);

        // Slowly modulate filter frequency to create a breathing ambient feeling
        let dir = 1;
        const interval = setInterval(() => {
          if (!ambientPlaying && ambientOscsRef.current.length === 0) {
            clearInterval(interval);
            return;
          }
          try {
            const currentFreq = filter.frequency.value;
            let nextFreq = currentFreq + dir * 15;
            if (nextFreq > 320) dir = -1;
            if (nextFreq < 120) dir = 1;
            filter.frequency.linearRampToValueAtTime(nextFreq, ctx.currentTime + 1.0);
          } catch(e) {
            clearInterval(interval);
          }
        }, 1000);
      }
    } catch (e) {
      console.warn("Ambient toggle failed:", e);
    }
  };

  // Clean up on unmount
  useEffect(() => {
    return () => {
      ambientOscsRef.current.forEach(osc => {
        try { osc.stop(); } catch(e) {}
      });
    };
  }, []);

  return {
    ambientPlaying,
    toggleAmbient,
    playHoverTick,
    playClick
  };
}
export type AudioSystem = ReturnType<typeof useAudio>;
