/** Phase C1 : sanctuaires bâtis par étapes, dieux sur la carte, aide divine, Loki. */

import { describe, expect, it } from "vitest";
import { applyCommand, hasSanctuary, sanctuaryRemaining } from "../src";
import type { BuildingRule, GameEvent, GameState, GodRule, Rules } from "../src";
import { flatGame, runDays, testRules } from "./fixtures";

const SANCTUARY: BuildingRule = {
  id: "sanctuary",
  category: "religion",
  size: 2,
  cost: 10,
  employees: 0,
  needsRoad: true,
  placement: "land",
  sanctuary: {
    god: "thor",
    materials: { wood: 20, stone: 10 },
    buildPerDay: 5,
    buyLoad: 5,
    favorPerDay: 2,
  },
};

function godRules(): Rules {
  const base = testRules();
  const gods: GodRule[] = base.gods.map((g) =>
    g.id === "thor"
      ? {
          ...g,
          visit: {
            everyDays: 5,
            days: 3,
            radius: 3,
            aura: { kind: "fireSafety" },
            chasesLoki: true,
          },
          help: { effect: { kind: "banish" }, cooldownDays: 10 },
        }
      : g,
  );
  return {
    ...base,
    buildings: [...base.buildings, SANCTUARY],
    gods,
    loki: {
      firstYear: 0,
      minPopulation: 0,
      attackPerMille: 0,
      moveEveryTicks: 1,
      ticksToDestroy: 2,
      maxDestroyed: 2,
    },
  };
}

function build(state: GameState, rules: Rules, building: string, x: number, y: number): void {
  const result = applyCommand(state, rules, { type: "build", building, x, y });
  if (!result.ok) throw new Error(`${building} en ${x},${y} : ${result.error}`);
}

function withSanctuary(rules: Rules): GameState {
  const state = flatGame(rules);
  for (let x = 0; x < 12; x++) build(state, rules, "road", x, 4);
  build(state, rules, "sanctuary", 2, 2);
  return state;
}

describe("sanctuaires et dieux", () => {
  it("le sanctuaire se bâtit avec les matériaux livrés, puis le dieu arrive", () => {
    const rules = godRules();
    const state = withSanctuary(rules);
    const s = state.buildings.find((b) => b.type === "sanctuary")!;
    expect(sanctuaryRemaining(s, rules)).toBe(30);
    // Sans matériaux, le chantier n'avance pas.
    runDays(state, rules, 3);
    expect(sanctuaryRemaining(s, rules)).toBe(30);
    expect(applyCommand(state, rules, { type: "requestHelp", god: "thor" }).ok).toBe(false);

    s.goods = { wood: 20, stone: 10 };
    const events: GameEvent[] = [];
    runDays(state, rules, 8, (e) => events.push(e));
    expect(sanctuaryRemaining(s, rules)).toBe(0);
    expect(events.some((e) => e.type === "sanctuaryCompleted")).toBe(true);
    expect(hasSanctuary(state, rules, "thor")).toBe(true);
    // Le dieu sort se promener dans les rues.
    expect(events.some((e) => e.type === "godVisit")).toBe(true);
  });

  it("l'aide divine s'applique puis demande d'attendre", () => {
    const rules = godRules();
    const state = withSanctuary(rules);
    const s = state.buildings.find((b) => b.type === "sanctuary")!;
    s.built = { wood: 20, stone: 10 };
    const events: GameEvent[] = [];
    expect(applyCommand(state, rules, { type: "requestHelp", god: "thor" }).ok).toBe(true);
    runDays(state, rules, 1, (e) => events.push(e));
    expect(events.some((e) => e.type === "godHelp")).toBe(true);
    const again = applyCommand(state, rules, { type: "requestHelp", god: "thor" });
    expect(again).toEqual({ ok: false, error: "helpNotReady" });
  });

  it("Loki détruit des bâtiments", () => {
    const rules = godRules();
    const state = withSanctuary(rules);
    build(state, rules, "house", 8, 2);
    state.avatars.push({
      id: 1,
      god: "loki",
      hostile: true,
      x: 10,
      y: 0,
      px: 10,
      py: 0,
      until: 0,
      progress: 0,
      destroyed: 0,
    });
    const events: GameEvent[] = [];
    runDays(state, rules, 20, (e) => events.push(e));
    expect(events.some((e) => e.type === "lokiDestroyed")).toBe(true);
  });

  it("l'aide de Thor chasse Loki", () => {
    const rules = godRules();
    const state = withSanctuary(rules);
    const s = state.buildings.find((b) => b.type === "sanctuary")!;
    s.built = { wood: 20, stone: 10 };
    state.avatars.push({
      id: 9,
      god: "loki",
      hostile: true,
      x: 23,
      y: 23,
      px: 23,
      py: 23,
      until: 0,
      progress: 0,
      destroyed: 0,
    });
    const events: GameEvent[] = [];
    applyCommand(state, rules, { type: "requestHelp", god: "thor" });
    runDays(state, rules, 1, (e) => events.push(e));
    expect(events.some((e) => e.type === "lokiBanished")).toBe(true);
    expect(state.avatars.some((a) => a.hostile)).toBe(false);
  });
});
