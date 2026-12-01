import { describe, expect, it } from "vitest";
import { TERRAIN, applyCommand, createGame, step } from "@odin/core";
import { defaultRules, validateRules } from "../src";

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

  it("supportent 3 ans de simulation d'un village type", () => {
    const rules = defaultRules;
    const state = createGame(rules, { seed: 1 });
    state.terrain = state.terrain.map(() => TERRAIN.Grass);
    const build = (building: string, x: number, y: number): void => {
      applyCommand(state, rules, { type: "build", building, x, y });
    };
    for (let x = 0; x < 30; x++) build("road", x, 10);
    for (let i = 0; i < 8; i++) build("house", i * 2, 8);
    build("well", 16, 9);
    build("market", 18, 8);
    build("barley_farm", 0, 11);
    build("barley_farm", 3, 11);
    build("healer_hut", 20, 8);

    const ticks = rules.time.ticksPerDay * rules.time.daysPerMonth * rules.time.monthsPerYear * 3;
    for (let i = 0; i < ticks; i++) step(state, rules);

    expect(state.city.population).toBeGreaterThan(0);
    expect(state.buildings.some((b) => b.type === "house" && b.level >= 2)).toBe(true);
  });
});
