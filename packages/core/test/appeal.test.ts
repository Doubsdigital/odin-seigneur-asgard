import { describe, expect, it } from "vitest";
import { appealAt, applyCommand, buildingAt, footprintDistance } from "../src";
import type { Building, BuildingRule, Rules } from "../src";
import { flatGame, runDays, testRules } from "./fixtures";

const GARDEN: BuildingRule = {
  id: "garden",
  category: "decor",
  size: 1,
  cost: 5,
  employees: 0,
  needsRoad: false,
  placement: "land",
  appeal: { value: 8, range: 3 },
};

const QUARRY: BuildingRule = {
  id: "noisy",
  category: "industry",
  size: 2,
  cost: 5,
  employees: 0,
  needsRoad: false,
  placement: "land",
  appeal: { value: -10, range: 4 },
};

/** Règles de test où la chaumière exige un quartier attrayant (attrait ≥ 4). */
function appealRules(): Rules {
  const base = testRules();
  return {
    ...base,
    buildings: [...base.buildings, GARDEN, QUARRY],
    housingLevels: base.housingLevels.map((l, i) => (i === 1 ? { ...l, minAppeal: 4 } : l)),
  };
}

function village(rules: Rules) {
  const state = flatGame(rules);
  for (let x = 0; x < 12; x++)
    applyCommand(state, rules, { type: "build", building: "road", x, y: 2 });
  applyCommand(state, rules, { type: "build", building: "house", x: 0, y: 0 });
  applyCommand(state, rules, { type: "build", building: "well", x: 2, y: 0 });
  return state;
}

describe("attrait du quartier", () => {
  it("diminue avec la distance et s'annule au-delà de la portée", () => {
    expect(appealAt(8, 3, 0)).toBe(8);
    expect(appealAt(8, 3, 2)).toBe(4);
    expect(appealAt(8, 3, 4)).toBe(0);
    const a = { x: 0, y: 0, size: 2 } as Building;
    const b = { x: 3, y: 1, size: 1 } as Building;
    expect(footprintDistance(a, b)).toBe(2);
  });

  it("sans jardin, la maison ne peut pas évoluer ; avec un jardin, elle évolue", () => {
    const rules = appealRules();
    const state = village(rules);
    runDays(state, rules, 3);
    const house = buildingAt(state, 0, 0)!;
    expect(house.appeal).toBe(0);
    expect(house.level).toBe(0);

    applyCommand(state, rules, { type: "build", building: "garden", x: 0, y: 3 });
    runDays(state, rules, 3);
    expect(buildingAt(state, 0, 0)!.appeal).toBeGreaterThanOrEqual(4);
    expect(buildingAt(state, 0, 0)!.level).toBe(1);
  });

  it("un atelier bruyant à côté fait régresser la maison", () => {
    const rules = appealRules();
    const state = village(rules);
    applyCommand(state, rules, { type: "build", building: "garden", x: 0, y: 3 });
    runDays(state, rules, 3);
    expect(buildingAt(state, 0, 0)!.level).toBe(1);
    applyCommand(state, rules, { type: "build", building: "noisy", x: 4, y: 3 });
    runDays(state, rules, 6);
    expect(buildingAt(state, 0, 0)!.appeal).toBeLessThan(4);
    expect(buildingAt(state, 0, 0)!.level).toBe(0);
  });
});
