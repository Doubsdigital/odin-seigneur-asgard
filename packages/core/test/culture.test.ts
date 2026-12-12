import { describe, expect, it } from "vitest";
import { applyCommand, buildingAt } from "../src";
import type { BuildingRule, Rules } from "../src";
import { flatGame, runDays, testRules } from "./fixtures";

const SCHOOL: BuildingRule = {
  id: "school",
  category: "culture",
  size: 1,
  cost: 5,
  employees: 0,
  needsRoad: true,
  placement: "land",
  school: { venues: ["stage"] },
};
const STAGE: BuildingRule = {
  id: "stage",
  category: "culture",
  size: 1,
  cost: 5,
  employees: 0,
  needsRoad: true,
  placement: "land",
  roamer: { service: "sagas", range: 20, performers: true },
};

function cultureRules(): Rules {
  const base = testRules();
  return { ...base, buildings: [...base.buildings, SCHOOL, STAGE] };
}

function street(rules: Rules) {
  const state = flatGame(rules);
  state.city.treasury = 1000;
  for (let x = 0; x < 14; x++)
    applyCommand(state, rules, { type: "build", building: "road", x, y: 2 });
  applyCommand(state, rules, { type: "build", building: "house", x: 0, y: 0 });
  applyCommand(state, rules, { type: "build", building: "stage", x: 4, y: 1 });
  return state;
}

describe("culture : école → lieu de spectacle → artistes", () => {
  it("sans école, le lieu de spectacle n'envoie personne", () => {
    const rules = cultureRules();
    const state = street(rules);
    runDays(state, rules, 20);
    expect(state.walkers.some((w) => w.service === "sagas")).toBe(false);
    expect(buildingAt(state, 0, 0)!.access.sagas).toBeUndefined();
  });

  it("l'élève rejoint le lieu de spectacle, puis l'artiste sert les maisons", () => {
    const rules = cultureRules();
    const state = street(rules);
    applyCommand(state, rules, { type: "build", building: "school", x: 12, y: 1 });
    let trainee = false;
    for (let d = 0; d < 30; d++) {
      runDays(state, rules, 1);
      if (state.walkers.some((w) => w.kind === "trainee")) trainee = true;
    }
    expect(trainee).toBe(true);
    expect(buildingAt(state, 0, 0)!.access.sagas ?? 0).toBeGreaterThan(0);
  });

  it("l'élève passe les barrages routiers", () => {
    const rules = cultureRules();
    const state = street(rules);
    applyCommand(state, rules, { type: "build", building: "school", x: 12, y: 1 });
    applyCommand(state, rules, { type: "toggleRoadblock", x: 8, y: 2 });
    runDays(state, rules, 30);
    const stage = buildingAt(state, 4, 1)!;
    expect((stage.performers ?? 0) > 0 || state.walkers.some((w) => w.service === "sagas")).toBe(
      true,
    );
  });
});
