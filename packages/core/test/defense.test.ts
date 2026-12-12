/** Remparts, portes, tours, ponts et avenues. */

import { describe, expect, it } from "vitest";
import { TERRAIN, applyCommand, isRoadType } from "../src";
import type { BuildingRule, Rules } from "../src";
import { findRoadPath } from "../src/world/roads";
import { flatGame, runDays, testRules } from "./fixtures";

const EXTRA: BuildingRule[] = [
  {
    id: "bridge",
    category: "road",
    size: 1,
    cost: 1,
    employees: 0,
    needsRoad: false,
    placement: "water",
    road: true,
    drag: true,
  },
  {
    id: "avenue",
    category: "road",
    size: 1,
    cost: 1,
    employees: 0,
    needsRoad: false,
    placement: "land",
    road: true,
    drag: true,
  },
  {
    id: "palisade",
    category: "defense",
    size: 1,
    cost: 1,
    employees: 0,
    needsRoad: false,
    placement: "land",
    wall: 4,
  },
  {
    id: "wall_gate",
    category: "defense",
    size: 1,
    cost: 1,
    employees: 0,
    needsRoad: false,
    placement: "land",
    road: true,
    wall: 4,
  },
];

function rules(): Rules {
  const base = testRules();
  return { ...base, buildings: [...base.buildings, ...EXTRA] };
}

describe("remparts et passages", () => {
  it("un pont se pose sur l'eau et relie deux routes, comme les avenues et les portes", () => {
    const r = rules();
    const state = flatGame(r);
    for (let y = 0; y < state.height; y++) state.terrain[y * state.width + 5] = TERRAIN.Water;
    expect(applyCommand(state, r, { type: "build", building: "bridge", x: 6, y: 3 })).toEqual({
      ok: false,
      error: "blockedTerrain",
    });
    for (let x = 2; x <= 4; x++)
      applyCommand(state, r, { type: "build", building: "road", x, y: 3 });
    expect(applyCommand(state, r, { type: "build", building: "bridge", x: 5, y: 3 }).ok).toBe(true);
    applyCommand(state, r, { type: "build", building: "avenue", x: 6, y: 3 });
    applyCommand(state, r, { type: "build", building: "wall_gate", x: 7, y: 3 });
    applyCommand(state, r, { type: "build", building: "road", x: 8, y: 3 });
    expect(isRoadType(r, "bridge") && isRoadType(r, "wall_gate")).toBe(true);
    expect(findRoadPath(state, r, [2, 3], [8, 3], 50)).not.toBeNull();
  });

  it("un monstre met bien plus longtemps à abattre une palissade", () => {
    const r = rules();
    const state = flatGame(r);
    applyCommand(state, r, { type: "build", building: "palisade", x: 10, y: 10 });
    const monster = r.monsters[0]!;
    state.monsters.push({
      id: 1,
      type: monster.id,
      x: 11,
      y: 10,
      hp: 9999,
      progress: 0,
      destroyed: 0,
    });
    runDays(state, r, Math.ceil(monster.ticksToDestroy / r.time.ticksPerDay) + 1);
    expect(state.buildings.some((b) => b.type === "palisade")).toBe(true);
    runDays(state, r, Math.ceil((monster.ticksToDestroy * 4) / r.time.ticksPerDay) + 1);
    expect(state.buildings.some((b) => b.type === "palisade")).toBe(false);
  });
});
