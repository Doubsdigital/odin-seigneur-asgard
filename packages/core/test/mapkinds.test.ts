/** Types de carte de la partie libre. */

import { describe, expect, it } from "vitest";
import { MAP_KINDS, TERRAIN, canPlace, createGame, isLevel } from "../src";
import type { MapKind } from "../src";
import { carvePlateau, generateElevation, generateTerrain } from "../src/world/mapgen";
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

describe("relief", () => {
  it("des plateaux plats reliés par des pentes d'un seul niveau, au niveau 0 au bord de l'eau", () => {
    const rules = testRules();
    const state = createGame(rules, { seed: 9, map: "highlands" });
    const e = state.elevation!;
    const W = state.width + 1;
    expect(e.length).toBe(W * (state.height + 1));
    expect(Math.max(...e)).toBeGreaterThan(1);
    for (let y = 0; y < state.height; y++)
      for (let x = 0; x < W - 1; x++)
        expect(Math.abs(e[y * W + x]! - e[y * W + x + 1]!)).toBeLessThanOrEqual(1);
    // La plaine loin des montagnes reste plate (niveau 0).
    const peak = (x: number, y: number): boolean =>
      state.terrain[y * state.width + x] === TERRAIN.Mountain ||
      state.terrain[y * state.width + x] === TERRAIN.Volcano;
    for (let y = 6; y < state.height - 6; y += 3)
      for (let x = 6; x < state.width - 6; x += 3) {
        let far = true;
        for (let dy = -6; dy <= 6 && far; dy++)
          for (let dx = -6; dx <= 6; dx++) if (peak(x + dx, y + dy)) far = false;
        if (far) expect(e[y * W + x]).toBe(0);
      }
    // Une maison refuse la pente, un chemin l'accepte.
    const size = rules.buildings.find((b) => b.id === "house")!.size;
    const grass = (x: number, y: number): boolean => {
      for (let dy = 0; dy < size; dy++)
        for (let dx = 0; dx < size; dx++)
          if (state.terrain[(y + dy) * state.width + x + dx] !== TERRAIN.Grass) return false;
      return true;
    };
    let slope: [number, number] | null = null;
    for (let y = 2; y < state.height - 4 && !slope; y++)
      for (let x = 2; x < state.width - 4 && !slope; x++)
        if (grass(x, y) && !isLevel(state, x, y, size)) slope = [x, y];
    expect(slope).not.toBeNull();
    const [sx, sy] = slope!;
    state.city.treasury = 10000;
    expect(canPlace(state, rules, "house", sx, sy)).toEqual({ ok: false, error: "slope" });
    expect(canPlace(state, rules, "road", sx, sy)).toEqual({ ok: true });
  });
});

describe("plateau", () => {
  it("une plaine entourée de montagnes, ouverte par un col, plus haute que le reste", () => {
    const W = 64;
    const H = 64;
    const terrain = generateTerrain(W, H, { rngState: seedToRngState(3) }, "inland");
    const rng = { rngState: seedToRngState(3 ^ 0x5eed) };
    const p = carvePlateau(terrain, W, H, rng, "inland");
    expect(p).not.toBeNull();
    const e = generateElevation(terrain, W, H, rng, "inland", p);
    const corner = (x: number, y: number): number => e[y * (W + 1) + x]!;
    // Centre du plateau en hauteur, montagnes tout autour sauf au col.
    expect(corner(p!.x, p!.y)).toBe(2);
    expect(terrain[p!.y * W + p!.x]).not.toBe(TERRAIN.Mountain);
    let peaks = 0;
    for (let a = 0; a < 16; a++) {
      const x = Math.round(p!.x + Math.cos((a / 16) * Math.PI * 2) * p!.r);
      const y = Math.round(p!.y + Math.sin((a / 16) * Math.PI * 2) * p!.r);
      if (terrain[y * W + x] === TERRAIN.Mountain) peaks++;
    }
    expect(peaks).toBeGreaterThanOrEqual(11);
    expect(peaks).toBeLessThan(16);
  });
});
