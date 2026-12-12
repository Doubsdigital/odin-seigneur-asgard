/** Phase D2 : relations, demandes des cités, cadeaux, alliés, rivale apaisée. */

import { describe, expect, it } from "vitest";
import { applyCommand, cityDefense } from "../src";
import type { GameEvent, GameState, Rules } from "../src";
import { syncStock } from "../src/systems/stock";
import { flatGame, runDays, testRules } from "./fixtures";

function diploRules(): Rules {
  const base = testRules();
  return {
    ...base,
    world: {
      ...base.world,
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
      },
    },
    invasions: {
      firstYear: 0,
      minPopulation: 0,
      perMille: 1000,
      warningDays: 5,
      baseStrength: 40,
      tributePerStrength: 2,
      plunderPercent: 50,
      buildingsBurned: 0,
    },
  };
}

function game(rules: Rules): GameState {
  const state = flatGame(rules);
  state.city.reserve.wood = 100;
  syncStock(state, rules);
  return state;
}

describe("diplomatie", () => {
  it("les relations partent de l'attitude de chaque cité", () => {
    const rules = diploRules();
    const state = game(rules);
    expect(state.world.relations).toEqual({ port: 60, foe: 10 });
  });

  it("livrer une demande rapporte de l'or et de l'amitié", () => {
    const rules = diploRules();
    const state = game(rules);
    state.world.request = { city: "port", resource: "wood", amount: 10, deadline: state.tick + 5 };
    const gold = state.city.treasury;
    expect(applyCommand(state, rules, { type: "fulfillRequest" }).ok).toBe(true);
    const events: GameEvent[] = [];
    runDays(state, rules, 1, (e) => events.push(e));
    expect(events.some((e) => e.type === "requestFulfilled")).toBe(true);
    expect(state.city.stock.wood).toBe(90);
    // 10 bois × 2 pièces × 200 %.
    expect(state.city.treasury - gold).toBeGreaterThanOrEqual(40);
    expect(state.world.relations.port).toBe(75);
    expect(state.world.request).toBeNull();
  });

  it("une demande ignorée vexe la cité", () => {
    const rules = diploRules();
    const state = game(rules);
    state.world.request = { city: "port", resource: "wood", amount: 999, deadline: state.tick + 2 };
    expect(applyCommand(state, rules, { type: "fulfillRequest" }).ok).toBe(false);
    runDays(state, rules, 3);
    expect(state.world.relations.port).toBe(48);
  });

  it("des cadeaux font une alliée, qui défend la cité", () => {
    const rules = diploRules();
    const state = game(rules);
    state.city.treasury = 1000;
    const before = cityDefense(state, rules);
    applyCommand(state, rules, { type: "sendGift", city: "port" });
    applyCommand(state, rules, { type: "sendGift", city: "port" });
    expect(state.world.relations.port).toBe(80);
    const events: GameEvent[] = [];
    runDays(state, rules, 1, (e) => events.push(e));
    expect(events.some((e) => e.type === "becameAlly")).toBe(true);
    expect(cityDefense(state, rules)).toBe(before + 50);
  });

  it("une relation trop froide empêche d'ouvrir la route", () => {
    const rules = diploRules();
    const state = game(rules);
    state.city.treasury = 1000;
    state.world.relations.port = 20;
    const r = applyCommand(state, rules, { type: "openRoute", city: "port" });
    expect(r.ok).toBe(false);
  });

  it("Jomsborg apaisée ne lance plus de raids", () => {
    const rules = diploRules();
    const angry = game(rules);
    runDays(angry, rules, rules.time.daysPerMonth + 1);
    expect(angry.invasion).not.toBeNull();

    const calm = game(rules);
    calm.world.relations.foe = 60;
    runDays(calm, rules, rules.time.daysPerMonth + 1);
    expect(calm.invasion).toBeNull();
  });
});
