/** Orientation des bâtiments choisie à la pose (affichage seulement). */

import { describe, expect, it } from "vitest";
import { applyCommand, buildingAt, createGame } from "../src";
import { testRules } from "./fixtures";

describe("orientation des bâtiments", () => {
  it("garde l'orientation demandée, ramenée entre 0 et 3", () => {
    const rules = testRules();
    const state = createGame(rules, { seed: 1 });
    state.city.treasury = 10_000;
    const r = applyCommand(state, rules, {
      type: "build",
      building: rules.houseBuildingId,
      x: 10,
      y: 10,
      rotation: 5,
    });
    expect(r.ok).toBe(true);
    expect(buildingAt(state, 10, 10)?.rotation).toBe(1);
  });

  it("n'ajoute rien sans orientation", () => {
    const rules = testRules();
    const state = createGame(rules, { seed: 1 });
    state.city.treasury = 10_000;
    applyCommand(state, rules, { type: "build", building: rules.houseBuildingId, x: 10, y: 10 });
    expect(buildingAt(state, 10, 10)?.rotation).toBeUndefined();
  });
});
