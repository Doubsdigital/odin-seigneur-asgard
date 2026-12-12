/** Route d'entrée et de sortie : les colons arrivent par l'entrée, les maisons isolées restent vides. */

import { describe, expect, it } from "vitest";
import {
  TERRAIN,
  applyCommand,
  buildingAt,
  createGame,
  entryNetwork,
  step,
  tileIndex,
} from "../src";
import type { GameState, Rules } from "../src";
import { runDays, testRules } from "./fixtures";

function entryRules(): Rules {
  const base = testRules();
  return { ...base, map: { ...base.map, entryRoad: true } };
}

function build(state: GameState, rules: Rules, building: string, x: number, y: number): void {
  const result = applyCommand(state, rules, { type: "build", building, x, y });
  if (!result.ok) throw new Error(`${building} en ${x},${y} : ${result.error}`);
}

describe("route d'entrée", () => {
  it("une route relie l'entrée (bord est) à la sortie (autre bord), gratuitement", () => {
    for (const seed of [1, 2, 3, 4, 5]) {
      const rules = entryRules();
      const state = createGame(rules, { seed });
      expect(state.city.treasury).toBe(rules.startingTreasury);
      const { entry, exit } = state;
      expect(entry?.x).toBe(state.width - 1);
      expect(exit).not.toBeNull();
      const onEdge =
        exit!.x === 0 ||
        exit!.y === 0 ||
        exit!.x === state.width - 1 ||
        exit!.y === state.height - 1;
      expect(onEdge).toBe(true);
      expect(buildingAt(state, entry!.x, entry!.y)?.type).toBe("road");
      expect(entryNetwork(state, rules).has(tileIndex(state, exit!.x, exit!.y))).toBe(true);
    }
  });

  it("les colons viennent par l'entrée, et seulement vers les maisons reliées", () => {
    const rules = entryRules();
    const state = createGame(rules, { seed: 3 });
    delete state.elevation; // test des routes, pas du relief
    const entry = state.entry!;
    // Une maison au bord de la route d'entrée, une autre sur un chemin isolé.
    build(state, rules, "house", entry.x - 2, entry.y - 2);
    const lonelyY = entry.y > 6 ? 0 : state.height - 4;
    // Le coin de la carte peut être en mer : on y fait un bout de terre ferme.
    for (let y = lonelyY; y < lonelyY + 3; y++)
      for (let x = 0; x < 4; x++) state.terrain[y * state.width + x] = TERRAIN.Grass;
    for (let x = 0; x < 4; x++) build(state, rules, "road", x, lonelyY + 2);
    build(state, rules, "house", 0, lonelyY);
    step(state, rules);
    const settlers = state.walkers.filter((w) => w.kind === "settler");
    expect(settlers.length).toBeGreaterThan(0);
    expect(settlers.every((w) => w.x === entry.x && w.y === entry.y)).toBe(true);
    runDays(state, rules, 10);
    const [linked, lonely] = state.buildings.filter((b) => b.type === "house");
    expect(linked?.residents).toBeGreaterThan(0);
    expect(lonely?.residents).toBe(0);
  });
});
