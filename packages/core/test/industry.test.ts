/** Phase B : biens des maisons, ateliers de transformation, domaines de notables. */

import { describe, expect, it } from "vitest";
import { applyCommand, buildingAt } from "../src";
import type { BuildingRule, GameState, Rules } from "../src";
import { flatGame, runDays, testRules } from "./fixtures";

function build(state: GameState, rules: Rules, building: string, x: number, y: number): void {
  const result = applyCommand(state, rules, { type: "build", building, x, y });
  if (!result.ok) throw new Error(`${building} en ${x},${y} : ${result.error}`);
}

/** Route en y = 2 et maisons au-dessus (main-d'œuvre pour les recruteurs). */
function village(state: GameState, rules: Rules, houses: number): void {
  for (let x = 0; x < 20; x++) build(state, rules, "road", x, 2);
  for (let i = 0; i < houses; i++) build(state, rules, "house", i * 2, 0);
}

function industryRules(): Rules {
  const base = testRules();
  const patch = (b: BuildingRule): BuildingRule => {
    if (b.id === "granary") {
      return {
        ...b,
        storage: { resources: ["food", "wood", "stone", "iron", "wool", "honey", "mead"] },
      };
    }
    if (b.id === "market") {
      const market: BuildingRule = {
        ...b,
        employees: 0,
        roamer: { service: "market", range: 8 },
        supply: { capacity: 60, buyLoad: 30, carry: 30, goods: ["food", "wool"], goodsLoad: 10 },
      };
      delete market.service;
      return market;
    }
    return b;
  };
  const brewery: BuildingRule = {
    id: "brewery",
    category: "industry",
    size: 1,
    cost: 5,
    employees: 1,
    needsRoad: true,
    placement: "land",
    production: {
      resource: "mead",
      perDay: 4,
      input: { resource: "honey", perUnit: 1, capacity: 20, buyLoad: 10 },
    },
  };
  const manor: BuildingRule = {
    id: "manor",
    category: "housing",
    size: 2,
    cost: 5,
    employees: 0,
    needsRoad: true,
    placement: "land",
  };
  return testRules({
    eliteHouseBuildingId: "manor",
    goods: { everyDays: 5, stockRounds: 2, residentsPerUnit: { wool: 10 } },
    buildings: [...base.buildings.map(patch), brewery, manor],
    housingLevels: [
      ...base.housingLevels,
      {
        id: "manor",
        capacity: 6,
        taxPerResident: 10,
        needs: ["water"],
        minMood: 0,
        diseaseBase: 0,
        elite: true,
      },
      {
        id: "estate",
        capacity: 8,
        taxPerResident: 12,
        needs: ["water", "wool"],
        minMood: 0,
        diseaseBase: 0,
        elite: true,
      },
    ],
  });
}

describe("biens et industrie", () => {
  it("la marchande dépose la laine dans les maisons, qui la consomment", () => {
    const rules = industryRules();
    const state = flatGame(rules);
    // Des maisons des deux côtés du marché : la marchande en croise quel que soit son chemin.
    village(state, rules, 6);
    build(state, rules, "granary", 10, 3);
    build(state, rules, "market", 6, 3);
    const granary = buildingAt(state, 10, 3)!;
    granary.goods.food = 25;
    granary.goods.wool = 25;
    // Une maison au moins est vêtue de laine à un moment (elle la consomme ensuite).
    let dressed = 0;
    for (let d = 0; d < 30; d++) {
      runDays(state, rules, 1);
      dressed = Math.max(
        dressed,
        state.buildings.filter((b) => b.type === "house" && b.needsMet.includes("wool")).length,
      );
    }
    expect(granary.goods.wool).toBeLessThan(25);
    expect(dressed).toBeGreaterThan(0);
  });

  it("la brasserie va chercher le miel et le transforme en hydromel", () => {
    const rules = industryRules();
    const state = flatGame(rules);
    village(state, rules, 2);
    build(state, rules, "granary", 10, 3);
    build(state, rules, "brewery", 6, 3);
    const granary = buildingAt(state, 10, 3)!;
    granary.goods.honey = 40;
    runDays(state, rules, 40);
    const brewery = buildingAt(state, 6, 3)!;
    expect(granary.goods.honey).toBeLessThan(40);
    expect((granary.goods.mead ?? 0) + brewery.stored).toBeGreaterThan(0);
  });

  it("sans miel, la brasserie ne produit rien", () => {
    const rules = industryRules();
    const state = flatGame(rules);
    village(state, rules, 2);
    build(state, rules, "granary", 10, 3);
    build(state, rules, "brewery", 6, 3);
    runDays(state, rules, 20);
    expect(buildingAt(state, 6, 3)!.stored).toBe(0);
    expect(state.city.stock.mead).toBe(0);
  });

  it("un domaine de notable reste notable et ses habitants ne travaillent pas", () => {
    const rules = industryRules();
    const state = flatGame(rules);
    village(state, rules, 0);
    build(state, rules, "manor", 4, 0);
    const manor = buildingAt(state, 4, 0)!;
    expect(manor.level).toBe(2);
    runDays(state, rules, 20);
    // Sans eau, le domaine ne peut pas descendre au rang de maison du peuple.
    expect(manor.level).toBe(2);
    expect(manor.residents).toBeGreaterThan(0);
    expect(state.city.elite).toBe(manor.residents);
    expect(state.city.workforce).toBe(0);
  });
});
