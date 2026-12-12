/** Phase C3 : huscarls, drakkars, invasions de pillards et tribut. */

import { describe, expect, it } from "vitest";
import { TERRAIN, applyCommand, cityDefense, landingSite } from "../src";
import type { BuildingRule, GameEvent, GameState, Rules } from "../src";
import { syncStock } from "../src/systems/stock";
import { flatGame, runDays, testRules } from "./fixtures";

const HALL: BuildingRule = {
  id: "warrior_hall",
  category: "civic",
  size: 2,
  cost: 10,
  employees: 0,
  needsRoad: true,
  placement: "land",
  defense: { power: 5, radius: 5 },
};

function armyRules(invasionPercent = 100): Rules {
  const base = testRules();
  return {
    ...base,
    buildings: [...base.buildings, HALL],
    difficulty: {
      default: "test",
      levels: base.difficulty.levels.map((l) => ({ ...l, invasionPercent, tributePercent: 100 })),
    },
    army: {
      weaponsPerHuscarl: 2,
      trainDays: 1,
      hall: "warrior_hall",
      huscarlsPerHall: 3,
      huscarlPower: 10,
      upkeepPerMonth: 1,
      shipyard: "shipyard",
      drakkarDays: 5,
      drakkarWood: 10,
      drakkarPower: 30,
      drakkarsPerYard: 2,
    },
    invasions: {
      firstYear: 0,
      minPopulation: 0,
      perMille: 1000,
      warningDays: 5,
      baseStrength: 40,
      tributePerStrength: 2,
      plunderPercent: 50,
      buildingsBurned: 2,
    },
  };
}

function withHall(rules: Rules): GameState {
  const state = flatGame(rules);
  for (let x = 0; x < 12; x++) {
    const r = applyCommand(state, rules, { type: "build", building: "road", x, y: 4 });
    if (!r.ok) throw new Error(r.error);
  }
  const r = applyCommand(state, rules, { type: "build", building: "warrior_hall", x: 2, y: 2 });
  if (!r.ok) throw new Error(r.error);
  state.city.reserve.weapons = 100;
  syncStock(state, rules);
  return state;
}

describe("armée", () => {
  it("la halle forme des huscarls avec des armes, jusqu'à sa capacité", () => {
    const rules = armyRules();
    const state = withHall(rules);
    state.invasion = null;
    runDays(state, rules, 10);
    expect(state.huscarls).toBe(3);
    expect(state.city.stock.weapons).toBe(94);
    expect(cityDefense(state, rules)).toBe(3 * 10 + 5);
  });

  it("pas d'armes, pas de huscarls", () => {
    const rules = armyRules();
    const state = withHall(rules);
    state.city.reserve.weapons = 0;
    syncStock(state, rules);
    runDays(state, rules, 5);
    expect(state.huscarls).toBe(0);
  });
});

describe("invasions", () => {
  it("une garnison assez forte repousse les pillards", () => {
    const rules = armyRules();
    const state = withHall(rules);
    state.huscarls = 10;
    state.invasion = { strength: 50, arrives: state.tick + 1, tribute: 100 };
    const events: GameEvent[] = [];
    runDays(state, rules, 20, (e) => events.push(e));
    expect(events.some((e) => e.type === "invasionRepelled")).toBe(true);
    expect(state.invasionsRepelled).toBe(1);
    // Les huscarls perdus sont ceux réellement tombés dans la mêlée (parfois aucun).
    expect(state.huscarls).toBeLessThanOrEqual(10);
  });

  it("la bataille se joue soldat par soldat et décide de l'issue", () => {
    const rules = armyRules();
    const state = withHall(rules);
    state.terrain[4 * state.width + 14] = TERRAIN.Water;
    state.huscarls = 10;
    state.invasion = { strength: 50, arrives: state.tick + 1, tribute: 100 };
    runDays(state, rules, 2);
    const battle = state.battle!;
    expect(landingSite(state, rules)).toEqual({ x: 13, y: 4 });
    expect(battle.fighters.filter((f) => f.side === 0).length).toBe(4);
    expect(battle.fighters.filter((f) => f.side === 1).length).toBeGreaterThan(4);
    // Au début, tout le monde est debout ; on se bat pendant quelques ticks.
    expect(battle.end).toBeUndefined();
    runDays(state, rules, 20);
    expect(battle.end).toBeDefined();
    expect(battle.won).toBe(true);
    // Chaque pillard est tombé sous les coups, un par un.
    expect(battle.fighters.filter((f) => f.side === 0).every((f) => f.hp <= 0)).toBe(true);
    expect(battle.rounds).toBeGreaterThan(1);
  });

  it("une cité trop faible est pillée et incendiée", () => {
    const rules = armyRules();
    const state = withHall(rules);
    state.city.reserve.weapons = 0;
    syncStock(state, rules);
    state.city.treasury = 1000;
    const before = state.buildings.length;
    state.invasion = { strength: 999, arrives: state.tick + 1, tribute: 100 };
    const events: GameEvent[] = [];
    runDays(state, rules, 20, (e) => events.push(e));
    const lost = events.find((e) => e.type === "invasionLost");
    expect(lost).toBeDefined();
    expect(state.city.treasury).toBeLessThanOrEqual(500);
    // Seule la halle n'est pas une route : les routes ne brûlent pas.
    expect(lost && lost.type === "invasionLost" && lost.burned).toBe(1);
    expect(state.buildings.length).toBe(before - 1);
  });

  it("le tribut renvoie les pillards", () => {
    const rules = armyRules();
    const state = withHall(rules);
    state.city.treasury = 1000;
    state.invasion = { strength: 999, arrives: state.tick + 3, tribute: 300 };
    expect(applyCommand(state, rules, { type: "payTribute" }).ok).toBe(true);
    expect(state.city.treasury).toBe(700);
    const events: GameEvent[] = [];
    runDays(state, rules, 4, (e) => events.push(e));
    expect(events.some((e) => e.type === "tributePaid")).toBe(true);
    expect(events.some((e) => e.type === "invasionLost")).toBe(false);
    expect(state.invasion).toBeNull();
  });

  it("la difficulté renforce les pillards", () => {
    const strength = (percent: number): number => {
      const rules = armyRules(percent);
      const state = withHall(rules);
      runDays(state, rules, rules.time.daysPerMonth + 1);
      return state.invasion?.strength ?? 0;
    };
    const normal = strength(100);
    expect(normal).toBeGreaterThan(0);
    expect(strength(150)).toBe(Math.round(normal * 1.5));
  });
});

describe("troupe dirigée", () => {
  it("la troupe marche où on l'envoie et frappe le monstre au contact", () => {
    // Sans pillards : sinon la troupe courrait au débarquement.
    const rules = armyRules();
    delete rules.invasions;
    const state = withHall(rules);
    state.invasion = null;
    state.huscarls = 10;
    expect(applyCommand(state, rules, { type: "moveSquad", x: 20, y: 20 }).ok).toBe(true);
    runDays(state, rules, 120);
    const sq = state.squad!;
    expect(Math.max(Math.abs(sq.x - 20), Math.abs(sq.y - 20))).toBeLessThanOrEqual(1);
    state.monsters.push({
      id: 99,
      type: "draugr",
      x: sq.x + 1,
      y: sq.y,
      hp: 8,
      progress: 0,
      destroyed: 0,
    });
    const events: GameEvent[] = [];
    runDays(state, rules, 20, (e) => events.push(e));
    expect(events.some((e) => e.type === "monsterSlain")).toBe(true);
    applyCommand(state, rules, { type: "recallSquad" });
    expect(state.squad).toBeNull();
  });

  it("loin du débarquement, les huscarls accourent et entrent dans la mêlée en renfort", () => {
    const rules = armyRules();
    const state = withHall(rules);
    state.terrain[4 * state.width + 14] = TERRAIN.Water;
    state.huscarls = 10;
    state.invasion = null;
    expect(applyCommand(state, rules, { type: "moveSquad", x: 20, y: 20 }).ok).toBe(true);
    runDays(state, rules, 2);
    state.invasion = { strength: 50, arrives: state.tick + 1, tribute: 100 };
    const events: GameEvent[] = [];
    runDays(state, rules, 2, (e) => events.push(e));
    const battle = state.battle!;
    expect(battle.fighters.filter((f) => f.side === 1).length).toBeGreaterThan(0);
    expect(battle.awaitingSquad).toBe(true);
    runDays(state, rules, 200, (e) => events.push(e));
    expect(events.some((e) => e.type === "squadJoined")).toBe(true);
  });
});
