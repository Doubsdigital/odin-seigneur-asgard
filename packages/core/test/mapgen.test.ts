import { describe, expect, it } from "vitest";
import { TERRAIN, createGame } from "../src";
import { generateTerrain } from "../src/world/mapgen";
import { testRules } from "./fixtures";

describe("génération de carte", () => {
  it("est identique pour une même graine", () => {
    const a = generateTerrain(64, 64, { rngState: 7 });
    const b = generateTerrain(64, 64, { rngState: 7 });
    expect(a).toEqual(b);
  });

  it("a une côte, des montagnes, des prés et une route d'entrée, quelle que soit la graine", () => {
    for (let seed = 1; seed <= 12; seed++) {
      const rules = testRules();
      const state = createGame(
        { ...rules, map: { width: 64, height: 64, entryRoad: true } },
        { seed },
      );
      const count = (t: number): number => state.terrain.filter((x) => x === t).length;
      expect(state.terrain[0]).toBe(TERRAIN.Water);
      expect(count(TERRAIN.Mountain)).toBeGreaterThan(5);
      expect(count(TERRAIN.Meadow)).toBeGreaterThan(5);
      expect(state.entry).toBeDefined();
      expect(state.buildings.filter((b) => b.type === rules.roadBuildingId).length).toBeGreaterThan(
        5,
      );
    }
  });
});
