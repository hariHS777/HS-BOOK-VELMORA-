"use client";

import React, { createContext, useContext, ReactNode } from "react";
import { useAudio, AudioSystem } from "@/hooks/useAudio";

const AudioSystemContext = createContext<AudioSystem | null>(null);

export function AudioProvider({ children }: { children: ReactNode }) {
  const audio = useAudio();
  return (
    <AudioSystemContext.Provider value={audio}>
      {children}
    </AudioSystemContext.Provider>
  );
}

export function useAudioSystem() {
  const context = useContext(AudioSystemContext);
  if (!context) {
    throw new Error("useAudioSystem must be used within an AudioProvider");
  }
  return context;
}
