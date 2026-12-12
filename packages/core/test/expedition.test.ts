/** Armée envoyée à l'étranger : voyage, bataille sur place, vassal et tribut, retour. */

import { describe, expect, it } from "vitest";
import { applyCommand, expeditionDays } from "../src";
import type { GameEvent, Rules } from "../src";
import { flatGame, runDays, testRules } from "./fixtures";

function expRules(): Rules {
  const base = testRules();
  return {
    ...base,
    army: {
      weaponsPerHuscarl: 2,
      trainDays: 1,
      hall: "warrior_hall",
      huscarlsPerHall: 3,
      huscarlPower: 10,
      upkeepPerMonth: 0,
      shipyard: "shipyard",
      drakkarDays: 5,
      drakkarWood: 10,
      drakkarPower: 30,
      drakkarsPerYard: 2,
      expedition: {
        daysPerDistance: 0.1,
        minDays: 3,
        huscarlsPerDrakkar: 10,
        garrison: { friendly: 60, neutral: 100, rival: 120 },
        tributePerMonth: 50,
        relationLoss: 30,
      },
    },
  };
}

describe("expéditions", () => {
  it("une armée assez forte soumet la cité rivale, qui paie tribut et cesse ses raids", () => {
    const rules = expRules();
    const state = flatGame(rules);
    state.huscarls = 20;
    state.drakkars = 2;
    expect(
      applyCommand(state, rules, {
        type: "sendExpedition",
        city: "foe",
        huscarls: 25,
        drakkars: 2,
      }),
    ).toEqual({ ok: false, error: "notEnoughHuscarls" });
    expect(
      applyCommand(state, rules, {
        type: "sendExpedition",
        city: "foe",
        huscarls: 20,
        drakkars: 1,
      }),
    ).toEqual({ ok: false, error: "notEnoughDrakkars" });
    expect(
      applyCommand(state, rules, { type: "sendExpedition", city: "foe", huscarls: 20, drakkars: 2 })
        .ok,
    ).toBe(true);
    // L'armée est partie : la cité est dégarnie.
    expect(state.huscarls).toBe(0);
    expect(state.drakkars).toBe(0);
    const days = expeditionDays(rules, "foe");
    const events: GameEvent[] = [];
    runDays(state, rules, days * 2 + 1, (e) => events.push(e));
    expect(events.some((e) => e.type === "expeditionWon" && e.city === "foe")).toBe(true);
    expect(state.world.vassals).toContain("foe");
    expect(events.some((e) => e.type === "expeditionReturned")).toBe(true);
    expect(state.expedition).toBeNull();
    expect(state.huscarls).toBeGreaterThan(0);
    expect(state.drakkars).toBe(2);
    // Tribut mensuel.
    const before = state.city.treasury;
    const tribute: GameEvent[] = [];
    runDays(state, rules, rules.time.daysPerMonth, (e) => tribute.push(e));
    expect(tribute.some((e) => e.type === "vassalTribute")).toBe(true);
    expect(state.city.treasury).toBeGreaterThan(before - 50);
    expect(
      applyCommand(state, rules, { type: "sendExpedition", city: "foe", huscarls: 1, drakkars: 1 }),
    ).toEqual({ ok: false, error: "alreadyVassal" });
  });

  it("une petite troupe est repoussée et la relation se dégrade", () => {
    const rules = expRules();
    const state = flatGame(rules);
    state.huscarls = 2;
    state.drakkars = 1;
    const relation = state.world.relations.port ?? 50;
    applyCommand(state, rules, { type: "sendExpedition", city: "port", huscarls: 2, drakkars: 1 });
    const events: GameEvent[] = [];
    runDays(state, rules, expeditionDays(rules, "port") * 2 + 1, (e) => events.push(e));
    expect(events.some((e) => e.type === "expeditionLost")).toBe(true);
    expect(state.world.vassals ?? []).not.toContain("port");
    expect(state.world.relations.port).toBeLessThan(relation);
    expect(state.huscarls).toBeLessThan(2);
  });
});
