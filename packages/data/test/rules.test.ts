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
      prepareReferenceMap(state, rules);
      const builder = new ReferenceBuilder();
      const days = rules.time.daysPerMonth * rules.time.monthsPerYear * 5;
      // Meilleur nombre de maisons de niveau 3+ sur les deux derniers mois : une
      // mesure ponctuelle varie trop quand Loki ou un monstre vient de raser un puits.
      let developed = 0;
      for (let d = 0; d < days; d++) {
        builder.buildAffordable(state, rules);
        for (let t = 0; t < rules.time.ticksPerDay; t++) step(state, rules);
        if (d >= days - rules.time.daysPerMonth * 2) {
          const count = state.buildings.filter((b) => b.type === "house" && b.level >= 3).length;
          developed = Math.max(developed, count);
        }
      }
      expect(state.city.population).toBeGreaterThan(350);
      expect(state.city.mood).toBeGreaterThanOrEqual(40);
      expect(state.outcome).not.toBe("lost");
      // Phase B : des notables vivent dans les domaines.
      expect(state.city.elite).toBeGreaterThan(0);
      expect(developed).toBeGreaterThanOrEqual(10);
    }
  }, 180_000); // 3 parties de 5 ans : 20 à 60 secondes selon la machine

  it.each([1, 7, 42])(
    "le niveau Ase reste très difficile : la cité de référence ne le gagne pas (graine %i)",
    (seed) => {
      const rules = defaultRules;
      const state = createGame(rules, { seed, difficulty: "olympian" });
      prepareReferenceMap(state, rules);
      const builder = new ReferenceBuilder();
      const days = rules.time.daysPerMonth * rules.time.monthsPerYear * 5;
      for (let d = 0; d < days && state.outcome === "playing"; d++) {
        builder.buildAffordable(state, rules);
        for (let t = 0; t < rules.time.ticksPerDay; t++) step(state, rules);
      }
      // Perdue, ou survivante sans avoir rempli les objectifs : jamais gagnée en 5 ans.
      expect(state.outcome).not.toBe("won");
    },
    120_000,
  );
});
