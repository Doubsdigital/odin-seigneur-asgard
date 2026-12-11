/** Difficulté et salaires, d'après Zeus. */

import { describe, expect, it } from "vitest";
import { applyCommand, buildingCost, createGame, getBuildingRule } from "../src";
import type { DifficultyRule, Rules } from "../src";
import { flatGame, runDays, testRules } from "./fixtures";

function level(id: string, patch: Partial<DifficultyRule>): DifficultyRule {
  return {
    id,
    costPercent: 100,
    firePercent: 100,
    diseasePercent: 100,
    unrestPercent: 100,
    eliteTaxPercent: 100,
    halfTaxLevels: [],
    taxMoodDelta: [0, 0, 0],
    workforcePercent: [20, 50],
    ...patch,
  };
}

function difficultyRules(): Rules {
  const base = testRules();
  return {
    ...base,
    economy: {
      ...base.economy,
      defaultWageSetting: 1,
      wageSettings: [
        { id: "low", percent: 50, blocksImmigration: true },
        { id: "normal", percent: 100 },
      ],
    },
    difficulty: {
      default: "easy",
      levels: [level("easy", { costPercent: 50 }), level("hard", { costPercent: 200 })],
    },
  };
}

describe("difficulté", () => {
  it("la nouvelle partie prend la difficulté demandée, sinon celle par défaut", () => {
    const rules = difficultyRules();
    expect(createGame(rules, { seed: 1 }).city.difficulty).toBe("easy");
    expect(createGame(rules, { seed: 1, difficulty: "hard" }).city.difficulty).toBe("hard");
  });

  it("le coût des constructions dépend de la difficulté", () => {
    const rules = difficultyRules();
    const house = getBuildingRule(rules, "house");
    for (const difficulty of ["easy", "hard"]) {
      const state = flatGame(rules);
      state.city.difficulty = difficulty;
      const before = state.city.treasury;
      expect(applyCommand(state, rules, { type: "build", building: "house", x: 0, y: 0 }).ok).toBe(
        true,
      );
      expect(before - state.city.treasury).toBe(buildingCost(rules, house, difficulty));
    }
    expect(buildingCost(rules, house, "hard")).toBe(house.cost * 2);
    expect(buildingCost(rules, house, "easy")).toBe(Math.round(house.cost / 2));
  });

  it("un salaire plus bas réduit la main-d'œuvre et bloque les colons", () => {
    const rules = difficultyRules();
    const state = flatGame(rules);
    for (let x = 0; x < 10; x++)
      applyCommand(state, rules, { type: "build", building: "road", x, y: 2 });
    applyCommand(state, rules, { type: "build", building: "house", x: 0, y: 0 });
    runDays(state, rules, 40);
    const residents = state.city.population;
    expect(residents).toBeGreaterThan(0);
    expect(state.city.workforce).toBe(Math.floor((residents * 50) / 100));

    expect(applyCommand(state, rules, { type: "setWage", setting: 0 }).ok).toBe(true);
    applyCommand(state, rules, { type: "build", building: "house", x: 2, y: 0 });
    runDays(state, rules, 40);
    expect(state.city.workforce).toBe(Math.floor((state.city.population * 20) / 100));
    // La seconde maison reste vide : aucun colon ne vient avec des salaires trop bas.
    const second = state.buildings.find((b) => b.type === "house" && b.x === 2);
    expect(second?.residents ?? 0).toBe(0);
  });

  it("refuse un niveau de salaire inexistant", () => {
    const rules = difficultyRules();
    const state = flatGame(rules);
    expect(applyCommand(state, rules, { type: "setWage", setting: 5 }).ok).toBe(false);
  });
});
