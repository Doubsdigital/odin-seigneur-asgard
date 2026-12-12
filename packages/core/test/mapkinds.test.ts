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
