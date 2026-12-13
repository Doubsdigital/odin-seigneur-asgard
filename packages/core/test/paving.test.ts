/** Guilde des tailleurs de pierre : les avenues sont pavées avant d'embellir. */
import { describe, expect, it } from "vitest";
import { applyCommand, avenuesToPave, buildingAt, isPaved } from "../src";
import type { BuildingRule, Rules } from "../src";
import { paveAvenues } from "../src/systems/paving";
import { flatGame, testRules } from "./fixtures";

const AVENUE: BuildingRule = {
  id: "avenue",
  category: "road",
  size: 1,
  cost: 1,
  employees: 0,
  needsRoad: false,
  placement: "land",
  road: true,
  drag: true,
  pave: { stone: 2 },
  appeal: { value: 3, range: 2 },
};

const GUILD: BuildingRule = {
  id: "masons_guild",
  category: "industry",
  size: 2,
  cost: 1,
  employees: 0,
  needsRoad: false,
  placement: "land",
  paving: { stonePerDay: 3, range: 6, capacity: 40, buyLoad: 10 },
};

function rules(): Rules {
  const base = testRules();
  return { ...base, buildings: [...base.buildings, AVENUE, GUILD] };
}

describe("pavage des avenues", () => {
  it("une avenue posée reste en chantier, puis la guilde la pave avec sa pierre", () => {
    const r = rules();
    const state = flatGame(r);
    for (const x of [4, 5, 20])
      expect(applyCommand(state, r, { type: "build", building: "avenue", x, y: 4 }).ok).toBe(true);
    expect(applyCommand(state, r, { type: "build", building: "masons_guild", x: 4, y: 6 }).ok).toBe(
      true,
    );
    const a = buildingAt(state, 4, 4)!;
    const b = buildingAt(state, 5, 4)!;
    const far = buildingAt(state, 20, 4)!;
    const guild = buildingAt(state, 4, 6)!;
    expect(isPaved(a, r)).toBe(false);
    // Hors de portée : la guilde ne s'en occupe pas.
    expect(avenuesToPave(state, r, guild, 6)).toEqual([a, b]);

    // Sans pierre, rien n'avance.
    paveAvenues(state, r);
    expect(a.built.stone ?? 0).toBe(0);

    guild.goods.stone = 10;
    paveAvenues(state, r); // 3 pierres par jour : la 1re finie, la 2e commencée.
    expect(isPaved(a, r)).toBe(true);
    expect(b.built.stone).toBe(1);
    paveAvenues(state, r);
    expect(isPaved(b, r)).toBe(true);
    expect(guild.goods.stone).toBe(6);
    expect(isPaved(far, r)).toBe(false);
  });
});
