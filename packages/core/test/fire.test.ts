import { describe, expect, it } from "vitest";
import { applyCommand, buildingAt } from "../src";
import type { BuildingRule, Rules } from "../src";
import { flatGame, runDays, testRules } from "./fixtures";

const WATCH: BuildingRule = {
  id: "watch",
  category: "service",
  size: 1,
  cost: 5,
  employees: 1,
  needsRoad: true,
  placement: "land",
  roamer: { service: "fire", range: 20 },
};

/** Règles de test : les maisons gagnent 3 de risque par jour (brûlent en 34 jours). */
function fireRules(): Rules {
  const base = testRules();
  return {
    ...base,
    buildings: [
      ...base.buildings.map((b) => (b.id === "house" ? { ...b, fireRisk: 3 } : b)),
      WATCH,
    ],
  };
}

function street(rules: Rules) {
  const state = flatGame(rules);
  for (let x = 0; x < 12; x++)
    applyCommand(state, rules, { type: "build", building: "road", x, y: 2 });
  applyCommand(state, rules, { type: "build", building: "house", x: 0, y: 0 });
  applyCommand(state, rules, { type: "build", building: "house", x: 2, y: 0 });
  return state;
}

describe("incendies", () => {
  it("sans veilleur, une maison habitée finit par brûler", () => {
    const rules = fireRules();
    const state = street(rules);
    expect(buildingAt(state, 0, 0)?.type).toBe("house");
    const events: string[] = [];
    runDays(state, rules, 40, (e) => events.push(e.type));
    expect(buildingAt(state, 0, 0)).toBeUndefined();
    expect(events).toContain("fire");
  });

  it("le veilleur du guet remet le risque à zéro en passant", () => {
    const rules = fireRules();
    const state = street(rules);
    applyCommand(state, rules, { type: "build", building: "watch", x: 4, y: 1 });
    runDays(state, rules, 80);
    expect(buildingAt(state, 0, 0)?.type).toBe("house");
    expect(buildingAt(state, 0, 0)!.risk).toBeLessThan(100);
  });
});
