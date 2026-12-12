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

/** Règles de test : les maisons s'usent de 3 par jour (s'effondrent en 34 jours), sans incendie. */
function wearRules(): Rules {
  const base = testRules();
  return {
    ...base,
    buildings: [
      ...base.buildings.map((b) => (b.id === "house" ? { ...b, collapseRisk: 3 } : b)),
      WATCH,
    ],
  };
}

function street(rules: Rules) {
  const state = flatGame(rules);
  state.city.treasury = 1000;
  for (let x = 0; x < 12; x++)
    applyCommand(state, rules, { type: "build", building: "road", x, y: 2 });
  applyCommand(state, rules, { type: "build", building: "house", x: 0, y: 0 });
  applyCommand(state, rules, { type: "build", building: "house", x: 8, y: 0 });
  return state;
}

describe("effondrement et barrages routiers", () => {
  it("sans entretien, une maison habitée s'effondre", () => {
    const rules = wearRules();
    const state = street(rules);
    const events: string[] = [];
    runDays(state, rules, 40, (e) => events.push(e.type));
    expect(buildingAt(state, 0, 0)).toBeUndefined();
    expect(events).toContain("collapseRisk");
    expect(events).toContain("collapse");
  });

  it("le veilleur du guet entretient les bâtiments", () => {
    const rules = wearRules();
    const state = street(rules);
    applyCommand(state, rules, { type: "build", building: "watch", x: 4, y: 1 });
    runDays(state, rules, 80);
    expect(buildingAt(state, 0, 0)?.type).toBe("house");
    expect(buildingAt(state, 8, 0)?.type).toBe("house");
  });

  it("un barrage arrête le veilleur : la maison derrière s'effondre", () => {
    const rules = wearRules();
    const state = street(rules);
    applyCommand(state, rules, { type: "build", building: "watch", x: 4, y: 1 });
    const before = state.city.treasury;
    expect(applyCommand(state, rules, { type: "toggleRoadblock", x: 6, y: 2 }).ok).toBe(true);
    expect(state.city.treasury).toBeLessThan(before);
    runDays(state, rules, 80);
    expect(buildingAt(state, 0, 0)?.type).toBe("house");
    expect(buildingAt(state, 8, 0)).toBeUndefined();
  });

  it("un barrage ne se pose que sur un chemin et se retire d'un clic", () => {
    const rules = wearRules();
    const state = street(rules);
    expect(applyCommand(state, rules, { type: "toggleRoadblock", x: 5, y: 5 })).toEqual({
      ok: false,
      error: "notARoad",
    });
    applyCommand(state, rules, { type: "toggleRoadblock", x: 3, y: 2 });
    expect(buildingAt(state, 3, 2)?.roadblock).toBe(true);
    applyCommand(state, rules, { type: "toggleRoadblock", x: 3, y: 2 });
    expect(buildingAt(state, 3, 2)?.roadblock).toBeUndefined();
  });
});

describe("usure des maisons vides", () => {
  it("une maison vide s'abîme aussi", () => {
    const rules = wearRules();
    const state = street(rules);
    const house = buildingAt(state, 0, 0)!;
    house.residents = 0;
    runDays(state, rules, 1);
    expect(house.damage ?? 0).toBeGreaterThan(0);
  });
});

describe("ruines", () => {
  it("les ruines restent, gênent la construction et se déblaient contre une petite somme", () => {
    const rules = wearRules();
    const state = street(rules);
    runDays(state, rules, 200);
    expect(state.ruins?.some((r) => r.x === 0 && r.y === 0)).toBe(true);
    expect(applyCommand(state, rules, { type: "build", building: "house", x: 0, y: 0 })).toEqual({
      ok: false,
      error: "ruinsInTheWay",
    });
    const before = state.city.treasury;
    expect(applyCommand(state, rules, { type: "demolish", x: 1, y: 1 }).ok).toBe(true);
    expect(state.city.treasury).toBeLessThan(before);
    expect(state.ruins?.some((r) => r.x === 0 && r.y === 0)).toBe(false);
    expect(applyCommand(state, rules, { type: "build", building: "house", x: 0, y: 0 }).ok).toBe(
      true,
    );
  });
});
