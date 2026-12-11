import { describe, expect, it } from "vitest";
import { applyCommand, buildingAt, storageSpace } from "../src";
import { flatGame, testRules } from "./fixtures";

describe("réglages des entrepôts", () => {
  it("un entrepôt peut refuser puis réaccepter une ressource", () => {
    const rules = testRules();
    const state = flatGame(rules);
    expect(applyCommand(state, rules, { type: "build", building: "granary", x: 0, y: 0 }).ok).toBe(
      true,
    );
    const granary = buildingAt(state, 0, 0)!;
    expect(storageSpace(rules, granary, "wood")).toBeGreaterThan(0);

    const refuse = {
      type: "setStorage",
      building: granary.id,
      resource: "wood",
      accept: false,
    } as const;
    expect(applyCommand(state, rules, refuse).ok).toBe(true);
    expect(storageSpace(rules, granary, "wood")).toBe(0);
    expect(storageSpace(rules, granary, "food")).toBeGreaterThan(0);

    applyCommand(state, rules, { ...refuse, accept: true });
    expect(storageSpace(rules, granary, "wood")).toBeGreaterThan(0);
  });

  it("refuse un réglage sur un bâtiment qui n'est pas un entrepôt", () => {
    const rules = testRules();
    const state = flatGame(rules);
    applyCommand(state, rules, { type: "build", building: "well", x: 0, y: 0 });
    const well = buildingAt(state, 0, 0)!;
    const result = applyCommand(state, rules, {
      type: "setStorage",
      building: well.id,
      resource: "wood",
      accept: false,
    });
    expect(result).toEqual({ ok: false, error: "notAStorage" });
  });
});
