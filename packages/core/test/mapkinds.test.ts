/** Types de carte de la partie libre. */

import { describe, expect, it } from "vitest";
import { MAP_KINDS, TERRAIN, createGame } from "../src";
import type { MapKind } from "../src";
import { generateTerrain } from "../src/world/mapgen";
import { seedToRngState } from "../src/rng";
import { testRules } from "./fixtures";

function terrain(kind: MapKind, seed = 3): number[] {
  return generateTerrain(64, 64, { rngState: seedToRngState(seed) }, kind);
}
const count = (t: number[], type: number): number => t.filter((x) => x === type).length;

describe("types de carte", () => {
  it("le fjord par défaut ne change pas", () => {
    expect(terrain("fjord")).toEqual(generateTerrain(64, 64, { rngState: seedToRngState(3) }));
  });

  it("chaque type a son caractère, et l'entrée à l'est reste en terre ferme", () => {
    const fjord = terrain("fjord");
    const inland = terrain("inland");
    const islands = terrain("islands");
    const highlands = terrain("highlands");
    // Intérieur : pas de côte à l'ouest (seule la rivière y débouche).
    const westWater = (t: number[]): number =>
      Array.from({ length: 64 }, (_, y) => t[y * 64]).filter((x) => x === TERRAIN.Water).length;
    expect(westWater(fjord)).toBe(64);
    expect(westWater(inland)).toBeLessThan(10);
    expect(count(islands, TERRAIN.Water)).toBeGreaterThan(count(fjord, TERRAIN.Water));
    expect(count(highlands, TERRAIN.Mountain)).toBeGreaterThan(count(fjord, TERRAIN.Mountain));
    for (const t of [fjord, inland, islands, highlands])
      expect(t[32 * 64 + 63]).not.toBe(TERRAIN.Water);
  });

  it("une partie libre peut démarrer sur chaque type", () => {
    for (const map of MAP_KINDS) {
      const state = createGame(testRules(), { seed: 5, map });
      expect(state.terrain.length).toBe(state.width * state.height);
    }
  });
});

describe("chaînes de montagnes et cols", () => {
  it("une chaîne coupe la carte, mais des cols laissent passer d'une plaine à l'autre", () => {
    for (const kind of ["fjord", "inland", "highlands"] as const) {
      for (const seed of [1, 7, 42]) {
        const t = generateTerrain(64, 64, { rngState: seedToRngState(seed) }, kind);
        const open = (x: number, y: number): boolean => {
          const v = t[y * 64 + x];
          return v === TERRAIN.Grass || v === TERRAIN.Meadow;
        };
        // Parcours en largeur depuis l'entrée (bord est, milieu).
        const seen = new Set<number>([32 * 64 + 63]);
        const queue = [32 * 64 + 63];
        while (queue.length > 0) {
          const i = queue.pop()!;
          const x = i % 64;
          const y = Math.floor(i / 64);
          for (const [dx, dy] of [
            [1, 0],
            [-1, 0],
            [0, 1],
            [0, -1],
          ] as const) {
            const nx = x + dx;
            const ny = y + dy;
            if (nx < 0 || ny < 0 || nx >= 64 || ny >= 64 || !open(nx, ny)) continue;
            const j = ny * 64 + nx;
            if (!seen.has(j)) {
              seen.add(j);
              queue.push(j);
            }
          }
        }
        // On atteint l'ouest de la chaîne (x < 20) par un col.
        const west = [...seen].filter((i) => i % 64 < 20).length;
        expect(west, `${kind} ${seed}`).toBeGreaterThan(20);
        expect(count(t, TERRAIN.Mountain), `${kind} ${seed}`).toBeGreaterThan(80);
      }
    }
  });
});
