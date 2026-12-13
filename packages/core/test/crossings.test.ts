/** Marcheurs errants : aux carrefours, ils prennent la sortie la moins récente. */

import { describe, expect, it } from "vitest";
import { applyCommand, step } from "../src";
import type { BuildingRule, Rules } from "../src";
import { flatGame, testRules } from "./fixtures";

const WATCH: BuildingRule = {
  id: "watch",
  category: "service",
  size: 1,
  cost: 10,
  employees: 0,
  needsRoad: true,
  placement: "land",
  roamer: { service: "fire", range: 14 },
};

function rules(): Rules {
  const base = testRules();
  return { ...base, buildings: [...base.buildings, WATCH] };
}

describe("carrefours des marcheurs errants", () => {
  it("trois tournées successives prennent les trois branches d'un carrefour", () => {
    const r = rules();
    const state = flatGame(r);
    // Une croix de chemins centrée en (12, 12), bras de 6 cases ; la maison du guet au-dessus du bras ouest.
    const road = (x: number, y: number): void => {
      const res = applyCommand(state, r, { type: "build", building: "road", x, y });
      if (!res.ok) throw new Error(`chemin ${x},${y} : ${res.error}`);
    };
    for (let i = 0; i <= 12; i++) road(6 + i, 12);
    for (let i = 0; i <= 12; i++) if (i !== 6) road(12, 6 + i);
    expect(applyCommand(state, r, { type: "build", building: "watch", x: 6, y: 11 }).ok).toBe(true);
    // Sortie prise au carrefour à chaque tournée (aller seulement).
    const exits: string[] = [];
    const counted = new Set<number>();
    for (let t = 0; t < 4000 && exits.length < 3; t++) {
      step(state, r);
      for (const w of state.walkers) {
        if (w.kind !== "service" || w.returning || counted.has(w.id)) continue;
        if (w.x === 12 && w.y === 12 && (w.nx !== 12 || w.ny !== 12)) {
          counted.add(w.id);
          exits.push(`${w.nx - 12},${w.ny - 12}`);
        }
      }
    }
    // Trois tournées, trois branches différentes : nord, sud, est.
    expect(new Set(exits).size).toBe(3);
    const watch = state.buildings.find((b) => b.type === "watch")!;
    expect(Object.keys(watch.crossings ?? {}).length).toBeGreaterThan(0);
  });
});
