/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface FloatingBook {
  id: number;
  title: string;
  author: string;
  x: number; // percentage width
  y: number; // percentage height
  scale: number;
  rotation: number;
  depth: number; // speed/parallax coefficient (1-3)
  opacity: number;
  glowColor: string;
}

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  iconType: "library" | "author" | "legacy" | "ai";
  stats: string;
  quote: string;
}

export interface SoundPreset {
  name: string;
  active: boolean;
}
