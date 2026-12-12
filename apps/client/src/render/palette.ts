/** Couleurs du monde et petits outils de couleur. */

import { TERRAIN } from "@odin/core";
import type { Terrain } from "@odin/core";

export const SUMMER: Record<Terrain, number> = {
  [TERRAIN.Grass]: 0x6f9a4e,
  [TERRAIN.Water]: 0x2f6f9f,
  [TERRAIN.Forest]: 0x4f7a3c,
  [TERRAIN.Rock]: 0x80876a,
  [TERRAIN.Stump]: 0x6f9a4e,
  [TERRAIN.Meadow]: 0x8bb050,
  [TERRAIN.Mountain]: 0x7a7468,
  [TERRAIN.Volcano]: 0x4a3e38,
};

export const WINTER: Record<Terrain, number> = {
  [TERRAIN.Grass]: 0xe4ebef,
  [TERRAIN.Water]: 0x5f8fae,
  [TERRAIN.Forest]: 0xd6dfe3,
  [TERRAIN.Rock]: 0xc9cfd2,
  [TERRAIN.Stump]: 0xe4ebef,
  [TERRAIN.Meadow]: 0xe8eff2,
  [TERRAIN.Mountain]: 0xb7bec3,
  [TERRAIN.Volcano]: 0x5a4e48,
};

export const SAND = 0xcbb98a;
export const PINE = 0x2f5a35;

export function shade(color: number, factor: number): number {
  const r = Math.min(255, Math.floor(((color >> 16) & 0xff) * factor));
  const g = Math.min(255, Math.floor(((color >> 8) & 0xff) * factor));
  const b = Math.min(255, Math.floor((color & 0xff) * factor));
  return (r << 16) | (g << 8) | b;
}

/** Mélange linéaire de deux couleurs (t = 0 → a, t = 1 → b). */
export function mix(a: number, b: number, t: number): number {
  const ch = (c: number, s: number): number => (c >> s) & 0xff;
  const m = (s: number): number => Math.round(ch(a, s) + (ch(b, s) - ch(a, s)) * t) << s;
  return m(16) | m(8) | m(0);
}

/** Bruit pseudo-aléatoire stable par tuile (affichage uniquement). */
export function hash2(x: number, y: number): number {
  let h = (x * 374761393 + y * 668265263) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

export function toCss(color: number): string {
  return `#${color.toString(16).padStart(6, "0")}`;
}

export const RESOURCE_COLORS: Record<string, number> = {
  food: 0xe0c050,
  wood: 0x9b6a3c,
  stone: 0xb8b5ac,
  iron: 0x6a7a8a,
  wool: 0xf2efe6,
  honey: 0xe0a030,
  mead: 0xc98a2a,
  oil: 0x5a4a2a,
  weapons: 0x8a9aa8,
  horses: 0x8a5a3a,
};
