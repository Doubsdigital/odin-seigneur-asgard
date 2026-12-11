/** Phase C2 : héros (conditions d'arrivée, chasse aux monstres) et quêtes des dieux. */

import { describe, expect, it } from "vitest";
import { applyCommand } from "../src";
import type { BuildingRule, GameEvent, GameState, Rules } from "../src";
import { flatGame, runDays, testRules } from "./fixtures";

const HALL: BuildingRule = {
  id: "hall",
  category: "religion",
  size: 2,
  cost: 10,
  employees: 0,
  needsRoad: true,
  placement: "land",
  unique: true,
};

function heroRules(stockNeeded = 50): Rules {
  const base = testRules();
  return {
    ...base,
    buildings: [...base.buildings, HALL],
    heroes: [
      {
        id: "sigurd",
        hallId: "hall",
        moveEveryTicks: 1,
        requirements: [{ kind: "stock", resource: "wood", min: stockNeeded }],
      },
    ],
    quests: {
      firstYear: 0,
      perMille: 0,
      deadlineDays: 5,
      travelDays: 3,
      rewardGold: 500,
      rewardFavor: 20,
      failFavor: 10,
    },
  };
}

function build(state: GameState, rules: Rules, building: string, x: number, y: number): void {
  const result = applyCommand(state, rules, { type: "build", building, x, y });
  if (!result.ok) throw new Error(`${building} en ${x},${y} : ${result.error}`);
}

function withHall(rules: Rules): GameState {
  const state = flatGame(rules);
  for (let x = 0; x < 12; x++) build(state, rules, "road", x, 4);
  build(state, rules, "hall", 2, 2);
  return state;
}

describe("héros", () => {
  it("le héros n'arrive que si ses conditions sont remplies", () => {
    const rules = heroRules(10_000);
    const state = withHall(rules);
    runDays(state, rules, 3);
    expect(state.heroes).toHaveLength(0);

    const ok = heroRules(10);
    const events: GameEvent[] = [];
    runDays(state, ok, 2, (e) => events.push(e));
    expect(state.heroes.map((h) => h.id)).toEqual(["sigurd"]);
    expect(events.some((e) => e.type === "heroArrived")).toBe(true);
  });

  it("le héros court abattre un monstre", () => {
    const rules = heroRules(10);
    const state = withHall(rules);
    runDays(state, rules, 1);
    state.monsters.push({
      id: 1,
      type: "troll",
      x: 10,
      y: 10,
      hp: 9999,
      progress: 0,
      destroyed: 0,
    });
    const events: GameEvent[] = [];
    runDays(state, rules, 30, (e) => events.push(e));
    expect(state.monsters).toHaveLength(0);
    const slain = events.find((e) => e.type === "monsterSlain");
    expect(slain && slain.type === "monsterSlain" && slain.by).toBe("hero");
    expect(state.heroes[0]?.slain).toBe(1);
  });
});

describe("quêtes", () => {
  it("envoyer le héros rapporte or et faveur à son retour", () => {
    const rules = heroRules(10);
    const state = withHall(rules);
    runDays(state, rules, 1);
    state.quest = { god: "thor", hero: "sigurd", deadline: state.tick + 5, returns: 0 };
    const gold = state.city.treasury;
    const favor = state.gods.thor ?? 0;
    expect(applyCommand(state, rules, { type: "sendOnQuest" }).ok).toBe(true);
    expect(state.heroes[0]?.awayUntil).toBeGreaterThan(0);
    const events: GameEvent[] = [];
    runDays(state, rules, 5, (e) => events.push(e));
    expect(events.some((e) => e.type === "questCompleted")).toBe(true);
    expect(state.quest).toBeNull();
    expect(state.heroes[0]?.awayUntil).toBe(0);
    expect(state.questsDone).toBe(1);
    expect(state.gods.thor ?? 0).toBeGreaterThan(favor - 10);
    expect(state.city.treasury).toBeGreaterThan(gold);
  });

  it("une quête ignorée offense le dieu", () => {
    const rules = heroRules(10);
    const state = withHall(rules);
    runDays(state, rules, 1);
    state.gods.thor = 50;
    state.quest = { god: "thor", hero: "sigurd", deadline: state.tick + 2, returns: 0 };
    const events: GameEvent[] = [];
    runDays(state, rules, 4, (e) => events.push(e));
    expect(events.some((e) => e.type === "questFailed")).toBe(true);
    expect(state.quest).toBeNull();
    expect(state.gods.thor ?? 0).toBeLessThan(45);
  });

  it("refuse d'envoyer un héros sans quête", () => {
    const rules = heroRules(10);
    const state = withHall(rules);
    expect(applyCommand(state, rules, { type: "sendOnQuest" }).ok).toBe(false);
  });
});
