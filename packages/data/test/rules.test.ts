import { describe, expect, it } from "vitest";
import { createGame, step } from "@odin/core";
import { ReferenceBuilder, defaultRules, prepareReferenceMap, validateRules } from "../src";

describe("règles par défaut", () => {
  it("sont valides", () => {
    expect(validateRules(defaultRules)).toEqual([]);
  });

  it("détectent un identifiant en double", () => {
    const broken = {
      ...defaultRules,
      buildings: [...defaultRules.buildings, defaultRules.buildings[0]!],
    };
    expect(validateRules(broken).length).toBeGreaterThan(0);
  });

  it("permettent à la cité de référence de prospérer 5 ans (graines 1, 7 et 42)", () => {
    for (const seed of [1, 7, 42]) {
      const rules = defaultRules;
      const state = createGame(rules, { seed });
      prepareReferenceMap(state);
      const builder = new ReferenceBuilder();
      const days = rules.time.daysPerMonth * rules.time.monthsPerYear * 5;
      for (let d = 0; d < days; d++) {
        builder.buildAffordable(state, rules);
        for (let t = 0; t < rules.time.ticksPerDay; t++) step(state, rules);
      }
      expect(state.city.population).toBeGreaterThan(600);
      expect(state.city.mood).toBeGreaterThanOrEqual(45);
      expect(state.outcome).not.toBe("lost");
      expect(state.buildings.filter((b) => b.type === "house" && b.level >= 3).length).toBe(24);
    }
  });
});
