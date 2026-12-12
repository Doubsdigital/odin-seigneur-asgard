/** Phase D3 : épisodes de campagne (objectifs, départ et menaces propres). */

import { describe, expect, it } from "vitest";
import { createGame } from "../src";
import type { GameEvent, Rules } from "../src";
import { runDays, testRules } from "./fixtures";

function campaignRules(): Rules {
  const base = testRules();
  return {
    ...base,
    monsterSettings: { firstYear: 0, minPopulation: 0, attackPerMille: 1000 },
    campaign: [
      {
        id: "calm",
        startingTreasury: 1234,
        startRoutes: ["port"],
        threats: { monsters: 99 },
        objectives: [{ id: "routes", kind: "routes", target: 1 }],
      },
    ],
  };
}

describe("campagne", () => {
  it("un épisode fixe le trésor, les routes et les objectifs de départ", () => {
    const rules = campaignRules();
    const state = createGame(rules, { seed: 1, episode: "calm" });
    expect(state.scenario.episode).toBe("calm");
    expect(state.city.treasury).toBe(1234);
    expect(state.world.routes).toEqual(["port"]);
    expect(state.scenario.objectives.map((o) => o.id)).toEqual(["routes"]);
  });

  it("une partie libre garde les objectifs des règles", () => {
    const rules = campaignRules();
    const state = createGame(rules, { seed: 1 });
    expect(state.scenario.episode).toBeNull();
    expect(state.scenario.objectives).toEqual(rules.objectives);
  });

  it("l'objectif « routes » est rempli dès le départ et donne la victoire", () => {
    const rules = campaignRules();
    const state = createGame(rules, { seed: 1, episode: "calm" });
    const events: GameEvent[] = [];
    runDays(state, rules, 1, (e) => events.push(e));
    expect(events.some((e) => e.type === "victory")).toBe(true);
  });

  it("les menaces désactivées par l'épisode n'apparaissent pas", () => {
    const rules = campaignRules();
    const free = createGame(rules, { seed: 1 });
    const calm = createGame(rules, { seed: 1, episode: "calm" });
    const days = rules.time.daysPerMonth * 3;
    const seen = { free: 0, calm: 0 };
    runDays(free, rules, days, (e) => {
      if (e.type === "monsterAppeared") seen.free++;
    });
    runDays(calm, rules, days, (e) => {
      if (e.type === "monsterAppeared") seen.calm++;
    });
    expect(seen.free).toBeGreaterThan(0);
    expect(seen.calm).toBe(0);
  });

  it("refuse un épisode inconnu", () => {
    expect(() => createGame(campaignRules(), { seed: 1, episode: "nope" })).toThrow();
  });
});
