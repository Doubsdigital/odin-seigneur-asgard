import { describe, expect, it } from "vitest";
import {
  TERRAIN,
  applyCommand,
  buildingAt,
  canPlace,
  createGame,
  dateFromTick,
  deserializeState,
  hashState,
  nextInt,
  serializeState,
  step,
  tileIndex,
} from "../src";
import type { GameState, Rules } from "../src";
import { flatGame, runDays, testRules } from "./fixtures";

/** Rangée de maisons le long d'une route horizontale en y = 2. */
function village(state: GameState, rules: Rules, houses = 3): void {
  for (let x = 0; x < 20; x++)
    applyCommand(state, rules, { type: "build", building: "road", x, y: 2 });
  for (let i = 0; i < houses; i++) {
    applyCommand(state, rules, { type: "build", building: "house", x: i * 2, y: 0 });
  }
}

describe("rng", () => {
  it("donne la même suite pour la même graine", () => {
    const a = { rngState: 123 };
    const b = { rngState: 123 };
    const seqA = Array.from({ length: 20 }, () => nextInt(a, 1000));
    const seqB = Array.from({ length: 20 }, () => nextInt(b, 1000));
    expect(seqA).toEqual(seqB);
  });
});

describe("création et calendrier", () => {
  it("génère la même carte pour la même graine", () => {
    const rules = testRules();
    expect(hashState(createGame(rules, { seed: 7 }))).toBe(
      hashState(createGame(rules, { seed: 7 })),
    );
    expect(hashState(createGame(rules, { seed: 7 }))).not.toBe(
      hashState(createGame(rules, { seed: 8 })),
    );
  });

  it("calcule la date depuis le tick", () => {
    const rules = testRules();
    expect(dateFromTick(0, rules)).toMatchObject({ year: 1, month: 0, day: 0 });
    expect(dateFromTick(10 * 12, rules)).toMatchObject({ year: 2, month: 0, day: 0 });
  });
});

describe("construction", () => {
  it("refuse les emplacements invalides et débite le trésor", () => {
    const rules = testRules();
    const state = flatGame(rules);
    expect(applyCommand(state, rules, { type: "build", building: "house", x: 0, y: 0 })).toEqual({
      ok: true,
    });
    expect(state.city.treasury).toBe(10_000 - 5);
    expect(canPlace(state, rules, "house", 1, 1)).toEqual({ ok: false, error: "occupied" });
    expect(canPlace(state, rules, "house", 23, 23)).toEqual({ ok: false, error: "outOfBounds" });
    expect(canPlace(state, rules, "nope", 5, 5)).toEqual({ ok: false, error: "unknownBuilding" });
    state.terrain[tileIndex(state, 10, 10)] = TERRAIN.Rock;
    expect(canPlace(state, rules, "road", 10, 10)).toEqual({ ok: false, error: "blockedTerrain" });
    state.city.treasury = 0;
    expect(canPlace(state, rules, "road", 5, 5)).toEqual({ ok: false, error: "notEnoughMoney" });
  });

  it("exige l'eau pour les bâtiments de rivage", () => {
    const rules = testRules();
    const state = flatGame(rules);
    expect(canPlace(state, rules, "dock", 5, 5)).toEqual({ ok: false, error: "notOnShore" });
    state.terrain[tileIndex(state, 6, 5)] = TERRAIN.Water;
    expect(canPlace(state, rules, "dock", 5, 5)).toEqual({ ok: true });
  });

  it("calcule l'accès routier et démolit", () => {
    const rules = testRules();
    const state = flatGame(rules);
    village(state, rules, 1);
    expect(buildingAt(state, 0, 0)?.hasRoad).toBe(true);
    applyCommand(state, rules, { type: "demolish", x: 1, y: 1 });
    expect(buildingAt(state, 0, 0)).toBeUndefined();
  });
});

describe("déterminisme", () => {
  it("deux parties identiques restent identiques", () => {
    const rules = testRules();
    const a = flatGame(rules, 99);
    const b = flatGame(rules, 99);
    village(a, rules);
    village(b, rules);
    runDays(a, rules, 200);
    runDays(b, rules, 200);
    expect(hashState(a)).toBe(hashState(b));
  });

  it("une sauvegarde rechargée continue à l'identique", () => {
    const rules = testRules();
    const a = flatGame(rules, 5);
    village(a, rules);
    runDays(a, rules, 50);
    const b = deserializeState(serializeState(a));
    runDays(a, rules, 50);
    runDays(b, rules, 50);
    expect(hashState(a)).toBe(hashState(b));
  });
});

describe("chaîne de causes", () => {
  it("les colons s'installent dans les maisons reliées à la route", () => {
    const rules = testRules();
    const state = flatGame(rules);
    village(state, rules, 3);
    applyCommand(state, rules, { type: "build", building: "house", x: 10, y: 10 }); // isolée
    runDays(state, rules, 3);
    expect(state.city.population).toBe(30);
    expect(buildingAt(state, 10, 10)?.residents).toBe(0);
  });

  it("une maison évolue avec l'eau puis régresse sans", () => {
    const rules = testRules();
    const state = flatGame(rules);
    village(state, rules, 1);
    applyCommand(state, rules, { type: "build", building: "well", x: 2, y: 0 });
    runDays(state, rules, 3);
    expect(buildingAt(state, 0, 0)?.level).toBe(1);
    applyCommand(state, rules, { type: "demolish", x: 2, y: 0 });
    runDays(state, rules, 4);
    expect(buildingAt(state, 0, 0)?.level).toBe(0);
  });

  it("le chômage fait chuter le moral", () => {
    const base = testRules();
    const rules = testRules({ mood: { ...base.mood, unemploymentMaxPenalty: 25 } });
    const state = flatGame(rules);
    village(state, rules, 5);
    runDays(state, rules, 3);
    expect(state.city.unemployed).toBe(state.city.workforce);
    expect(state.city.mood).toBeLessThan(50);
  });

  it("un moral bas déclenche des grèves, un moral critique des émeutes", () => {
    const rules = testRules();
    const state = flatGame(rules);
    village(state, rules, 5);
    applyCommand(state, rules, { type: "build", building: "farm", x: 12, y: 0 });
    applyCommand(state, rules, { type: "setTax", setting: 2 });
    const events: string[] = [];
    for (let i = 0; i < 10; i++) events.push(...step(state, rules).events.map((e) => e.type));
    expect(events).toContain("strikeStarted");
    expect(events).toContain("riot");
  });

  it("la garde protège des émeutes", () => {
    const base = testRules();
    const rules = testRules({ unrest: { ...base.unrest, strikeStartPerMille: 0 } });
    const state = flatGame(rules);
    village(state, rules, 2);
    applyCommand(state, rules, { type: "build", building: "guard", x: 4, y: 1 });
    runDays(state, rules, 30); // colons installés, recruteur passé, la garde a ses ouvriers
    state.city.taxSetting = 2; // impôt écrasant → moral critique
    const events = step(state, rules).events.map((e) => e.type);
    expect(events).toContain("riotQuelled");
    expect(events).not.toContain("riot");
  });

  it("une épidémie sans guérisseuse tue des habitants", () => {
    const base = testRules();
    const rules = testRules({ health: { ...base.health, noHealerRisk: 10_000 } });
    const state = flatGame(rules);
    village(state, rules, 2);
    const events: string[] = [];
    for (let i = 0; i < 5; i++) events.push(...step(state, rules).events.map((e) => e.type));
    expect(events).toContain("epidemic");
    expect(events).toContain("deaths");
  });

  it("le grenier vide provoque la famine", () => {
    const rules = testRules();
    const state = flatGame(rules);
    village(state, rules, 3);
    applyCommand(state, rules, { type: "build", building: "market", x: 6, y: 1 });
    const events: string[] = [];
    for (let i = 0; i < 30; i++) events.push(...step(state, rules).events.map((e) => e.type));
    expect(events).toContain("famine");
  });

  it("encaisse les impôts et paie les salaires chaque mois", () => {
    const rules = testRules();
    const state = flatGame(rules);
    village(state, rules, 2);
    const before = state.city.treasury;
    runDays(state, rules, 10);
    expect(state.city.lastMonth.taxes).toBe(20);
    expect(state.city.treasury).toBe(before + state.city.lastMonth.balance);
  });
});
