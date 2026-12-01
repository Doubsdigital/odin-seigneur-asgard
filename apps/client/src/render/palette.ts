/**
 * Apparence provisoire (formes et couleurs). Sera remplacée par de vrais
 * sprites/modèles sans toucher au reste : seul ce fichier et le renderer changent.
 */

import { TERRAIN } from "@odin/core";
import type { Terrain } from "@odin/core";

export const TERRAIN_COLORS: Record<Terrain, number> = {
  [TERRAIN.Grass]: 0x6f8f4e,
  [TERRAIN.Water]: 0x2f6f9f,
  [TERRAIN.Forest]: 0x2f5a35,
  [TERRAIN.Rock]: 0x8a8a84,
};

export interface BuildingLook {
  color: number;
  /** Hauteur du bloc en pixels. */
  height: number;
}

const LOOKS: Record<string, BuildingLook> = {
  road: { color: 0xa08b6a, height: 0 },
  barley_farm: { color: 0xd8c26a, height: 6 },
  fishing_hut: { color: 0x7c9fb0, height: 16 },
  market: { color: 0xc77d3e, height: 18 },
  well: { color: 0x5aa7d6, height: 10 },
  healer_hut: { color: 0x9fd3a1, height: 18 },
  mead_hall: { color: 0xb5523b, height: 30 },
  guard_post: { color: 0x6b6f8a, height: 34 },
};

/** Les maisons grandissent et se colorent selon leur niveau. */
const HOUSE_LEVELS: BuildingLook[] = [
  { color: 0x8c6b4a, height: 10 },
  { color: 0x9c7b52, height: 16 },
  { color: 0xb08a5a, height: 22 },
  { color: 0xc49a62, height: 28 },
  { color: 0xd9b36b, height: 36 },
];

export function lookFor(type: string, level: number, houseId: string): BuildingLook {
  if (type === houseId)
    return HOUSE_LEVELS[Math.min(level, HOUSE_LEVELS.length - 1)] ?? HOUSE_LEVELS[0]!;
  return LOOKS[type] ?? { color: 0xcccccc, height: 12 };
}

export function shade(color: number, factor: number): number {
  const r = Math.min(255, Math.floor(((color >> 16) & 0xff) * factor));
  const g = Math.min(255, Math.floor(((color >> 8) & 0xff) * factor));
  const b = Math.min(255, Math.floor((color & 0xff) * factor));
  return (r << 16) | (g << 8) | b;
}

export function toCss(color: number): string {
  return `#${color.toString(16).padStart(6, "0")}`;
}
