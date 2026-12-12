/** Dieux en colère, monstres envoyés par les dieux, duels entre dieux. */

import { describe, expect, it } from "vitest";
import { applyCommand } from "../src";
import type { GameEvent } from "../src";
import { createDayContext } from "../src/systems/context";
import { DUEL_TICKS } from "../src/systems/divine";
import { monthlyDivineEvents } from "../src/systems/religion";
import { diplomacyMonth } from "../src/systems/diplomacy";
import { updateSquad } from "../src/systems/squad";
import { flatGame, runDays, testRules } from "./fixtures";

describe("colère et combats des dieux", () => {
  it("un dieu en colère envoie son monstre sur la cité", () => {
    const base = testRules();
    const rules = {
      ...base,
      religion: { ...base.religion, eventPerMille: 1000, wrathMonsterPerMille: 1000 },
      gods: base.gods.map((g) => ({ ...g, monster: "troll" })),
      buildings: [
        ...base.buildings,
        {
          id: "temple_thor",
          category: "religion" as const,
          size: 1,
          cost: 1,
          employees: 0,
          needsRoad: false,
          placement: "land" as const,
          temple: { god: "thor", favorPerDay: 0 },
        },
      ],
    };
    const state = flatGame(rules);
    // Un dieu qu'on honorait (temple) puis qu'on délaisse.
    applyCommand(state, rules, { type: "build", building: "temple_thor", x: 3, y: 3 });
    state.gods.thor = 0;
    const events: GameEvent[] = [];
    monthlyDivineEvents(state, rules, createDayContext(events));
    expect(events.some((e) => e.type === "wrath")).toBe(true);
    expect(events.some((e) => e.type === "monsterAppeared" && e.god === "thor")).toBe(true);
    expect(state.monsters.length).toBe(1);
  });

  it("un dieu ami qui croise un dieu hostile l'affronte en duel", () => {
    const rules = testRules();
    const state = flatGame(rules);
    state.gods.thor = 100;
    const avatar = { hostile: false, px: 5, py: 5, until: 9999, progress: 0, destroyed: 0 };
    state.avatars.push({ ...avatar, id: 1, god: "thor", x: 5, y: 5 });
    state.avatars.push({ ...avatar, id: 2, god: "loki", hostile: true, x: 6, y: 5 });
    const events: GameEvent[] = [];
    runDays(state, rules, Math.ceil((DUEL_TICKS + 2) / rules.time.ticksPerDay), (e) =>
      events.push(e),
    );
    const duel = events.find((e) => e.type === "godDuel");
    expect(duel).toBeDefined();
    // Le vaincu quitte la cité.
    expect(state.avatars.length).toBe(1);
  });
});

describe("caprices des dieux et dieux ennemis", () => {
  it("même honoré, un dieu se fâche parfois et jette son propre sortilège", () => {
    const base = testRules();
    const rules = {
      ...base,
      religion: {
        ...base.religion,
        minPopulationForWrath: 0,
        capricePerMille: 1000,
        capriceMonsterPerMille: 1000,
      },
      gods: base.gods.map((g) => ({
        ...g,
        monster: "troll",
        wrath: { kind: "loseHuscarls" as const, percent: 50 },
      })),
    };
    const state = flatGame(rules);
    state.gods.thor = 100;
    state.huscarls = 20;
    const events: GameEvent[] = [];
    monthlyDivineEvents(state, rules, createDayContext(events));
    expect(events.some((e) => e.type === "wrath" && e.caprice === true)).toBe(true);
    expect(state.huscarls).toBe(10);
    expect(state.monsters.length).toBe(1);
  });

  it("une cité fâchée nous envoie son dieu, que les soldats ne peuvent vaincre", () => {
    const base = testRules();
    const rules = {
      ...base,
      world: {
        ...base.world,
        cities: base.world.cities.map((c) => ({ ...c, god: "thor" })),
        diplomacy: {
          startRelation: { friendly: 60, neutral: 40, rival: 10 },
          driftPerMonth: 0,
          requestPerMille: 0,
          requestDays: 5,
          requestMin: 10,
          requestMax: 10,
          rewardPercent: 200,
          requestGain: 15,
          requestLoss: 12,
          giftGold: 250,
          giftGoldPerPoint: 25,
          minRouteRelation: 30,
          allyRelation: 80,
          allyDefense: 50,
          peaceRelation: 50,
          tributeGain: 10,
          repelledLoss: 5,
          godSend: { perMille: 1000, belowRelation: 101, minPopulation: 0 },
        },
      },
      loki: {
        firstYear: 99,
        minPopulation: 0,
        attackPerMille: 0,
        moveEveryTicks: 14,
        ticksToDestroy: 60,
        maxDestroyed: 3,
      },
      gods: base.gods.map(({ monster: _m, ...g }) => g),
    };
    const state = flatGame(rules);
    const events: GameEvent[] = [];
    diplomacyMonth(state, rules, createDayContext(events));
    expect(events.some((e) => e.type === "godAttacks" && e.city !== undefined)).toBe(true);
    expect(state.avatars.some((a) => a.hostile && a.god === "thor")).toBe(true);
  });

  it("les monstres ont la peau dure face aux soldats", () => {
    const base = {
      ...testRules(),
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
    };
    const tough = { ...base, monsterSettings: { ...base.monsterSettings, armorPercent: 25 } };
    const soft = { ...base, monsterSettings: { ...base.monsterSettings, armorPercent: 100 } };
    const hit = (rules: typeof base): number => {
      const state = flatGame(rules);
      state.huscarls = 40;
      state.squad = { x: 5, y: 5, path: [] };
      state.monsters.push({
        id: 1,
        type: "troll",
        x: 5,
        y: 6,
        hp: 1000,
        progress: 0,
        destroyed: 0,
      });
      state.tick = 5;
      updateSquad(state, rules, createDayContext([]));
      return 1000 - state.monsters[0]!.hp;
    };
    expect(hit(tough)).toBeLessThan(hit(soft));
    expect(hit(tough) * 3).toBeLessThanOrEqual(hit(soft));
  });
});
