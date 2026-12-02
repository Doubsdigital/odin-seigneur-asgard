/** Métiers : la production vient des vrais déplacements des ouvriers. */

import { describe, expect, it } from "vitest";
import { TERRAIN, applyCommand, buildingAt, step, tileIndex } from "../src";
import type { BuildingRule, GameState, Rules } from "../src";
import { flatGame, runDays, testRules } from "./fixtures";

function build(state: GameState, rules: Rules, building: string, x: number, y: number): void {
  const result = applyCommand(state, rules, { type: "build", building, x, y });
  if (!result.ok) throw new Error(`${building} en ${x},${y} : ${result.error}`);
}

/** Règles de test où les ateliers travaillent par allers-retours. */
function jobRules(): Rules {
  const base = testRules();
  const patch = (b: BuildingRule): BuildingRule => {
    switch (b.id) {
      case "woodcutter":
        return {
          ...b,
          production: {
            resource: "wood",
            perDay: 0,
            gather: { source: "forest", gatherers: 1, workTicks: 3, load: 10, range: 10 },
          },
        };
      case "farm":
        return {
          ...b,
          production: {
            resource: "food",
            perDay: 0,
            gather: {
              source: "field",
              gatherers: 2,
              workTicks: 2,
              load: 50,
              range: 0,
              sessions: 3,
            },
          },
        };
      case "granary":
        return { ...b, storage: { resources: ["food", "wood", "stone", "iron"], capacity: 25 } };
      case "market": {
        const market: BuildingRule = {
          ...b,
          employees: 0,
          roamer: { service: "market", range: 8 },
          supply: { capacity: 60, buyLoad: 30, carry: 30 },
        };
        delete market.service;
        return market;
      }
      default:
        return b;
    }
  };
  const lodge: BuildingRule = {
    id: "lodge",
    category: "food",
    size: 1,
    cost: 5,
    employees: 1,
    needsRoad: true,
    placement: "land",
    production: {
      resource: "food",
      perDay: 0,
      gather: { source: "game", gatherers: 1, workTicks: 2, load: 15, range: 12 },
    },
  };
  return testRules({
    buildings: [...base.buildings.map(patch), lodge],
    nature: { regrowDays: 8, maxAnimals: 0, animalTicksPerTile: 1000 },
  });
}

/** Route en y = 2 et maisons au-dessus (main-d'œuvre pour les recruteurs). */
function village(state: GameState, rules: Rules, houses: number): void {
  for (let x = 0; x < 20; x++) build(state, rules, "road", x, 2);
  for (let i = 0; i < houses; i++) build(state, rules, "house", i * 2, 0);
}

describe("métiers", () => {
  it("le bûcheron marche jusqu'à l'arbre, l'abat (souche) et rapporte le bois", () => {
    const rules = jobRules();
    const state = flatGame(rules);
    const tree = tileIndex(state, 4, 5);
    state.terrain[tree] = TERRAIN.Forest;
    village(state, rules, 2);
    build(state, rules, "woodcutter", 4, 3);

    let sawWorking = false;
    for (let i = 0; i < 40 && state.terrain[tree] === TERRAIN.Forest; i++) {
      step(state, rules);
      sawWorking ||= state.walkers.some((w) => w.kind === "gatherer" && w.work > 0);
    }
    expect(sawWorking).toBe(true);
    expect(state.terrain[tree]).toBe(TERRAIN.Stump);
    // Le rondin n'est à l'atelier qu'une fois le bûcheron rentré.
    runDays(state, rules, 5);
    expect(buildingAt(state, 4, 3)?.stored).toBe(10);
    // Plus d'arbre : il attend que la forêt repousse.
    expect(buildingAt(state, 4, 3)?.noSource).toBe(true);
    // L'arbre repousse… et le bûcheron revient l'abattre.
    runDays(state, rules, 20);
    expect(buildingAt(state, 4, 3)?.stored).toBe(20);
  });

  it("le chasseur traque un cerf, le tue et rapporte le gibier", () => {
    const rules = jobRules();
    const state = flatGame(rules);
    village(state, rules, 2);
    build(state, rules, "lodge", 4, 3);
    state.animals.push({ id: 1, x: 10, y: 8, nx: 10, ny: 8, progress: 0, hunted: 0 });
    let tracked = false;
    for (let i = 0; i < 40; i++) {
      step(state, rules);
      tracked ||= state.animals.some((a) => a.hunted > 0);
    }
    expect(tracked).toBe(true);
    runDays(state, rules, 20);
    expect(state.animals).toHaveLength(0);
    expect(buildingAt(state, 4, 3)?.stored).toBe(15);
  });

  it("le champ mûrit au fil du travail des fermiers, puis la récolte est prête", () => {
    const rules = jobRules();
    const state = flatGame(rules);
    village(state, rules, 3);
    build(state, rules, "farm", 10, 3);
    const farm = buildingAt(state, 10, 3)!;
    let grew = false;
    for (let i = 0; i < 60 && farm.stored === 0; i++) {
      step(state, rules);
      grew ||= farm.growth > 0 && farm.stored === 0;
    }
    expect(grew).toBe(true);
    expect(farm.stored).toBe(50);
  });

  it("un entrepôt plein refuse les porteurs, ressource par ressource", () => {
    const rules = jobRules();
    const state = flatGame(rules);
    village(state, rules, 3);
    build(state, rules, "farm", 10, 3);
    build(state, rules, "granary", 13, 3);
    runDays(state, rules, 80);
    const granary = buildingAt(state, 13, 3)!;
    expect(granary.goods.food).toBe(25);
    expect(state.city.stock.food).toBe(25);
    expect(buildingAt(state, 10, 3)?.delivering).toBe(false);
  });

  it("l'acheteur prend le grain au grenier, la marchande le dépose dans les maisons", () => {
    const rules = jobRules();
    const state = flatGame(rules);
    village(state, rules, 2);
    build(state, rules, "granary", 10, 3);
    build(state, rules, "market", 6, 3);
    buildingAt(state, 10, 3)!.goods.food = 25;
    runDays(state, rules, 30);
    expect(buildingAt(state, 10, 3)?.goods.food).toBeLessThan(25);
    const fed = state.buildings.filter((b) => b.type === "house" && b.needsMet.includes("food"));
    expect(fed.length).toBeGreaterThan(0);
  });
});
