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
      expect(state.city.population).toBeGreaterThan(350);
      expect(state.city.mood).toBeGreaterThanOrEqual(40);
      expect(state.outcome).not.toBe("lost");
      // Phase B : des notables vivent dans les domaines.
      expect(state.city.elite).toBeGreaterThan(0);
      expect(
        state.buildings.filter((b) => b.type === "house" && b.level >= 3).length,
        // Seuil 8 : Loki (phase C) ravage parfois un puits ou un marché juste avant
        // la mesure, et quelques maisons perdent un niveau le temps de le rebâtir.
      ).toBeGreaterThanOrEqual(8);
    }
  }, 60_000); // 3 parties de 5 ans : quelques secondes
});
