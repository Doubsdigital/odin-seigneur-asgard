/** Torg et étals, entrepôts à vider ou qui vont chercher, festin des grands domaines. */

import { describe, expect, it } from "vitest";
import { applyCommand, tradePrice } from "../src";
import type { BuildingRule, Rules } from "../src";
import { marketGoods } from "../src/systems/walkers";
import { flatGame, runDays, testRules } from "./fixtures";
import type { GameState } from "../src";

function build(state: GameState, r: Rules, building: string, x: number, y: number): void {
  const result = applyCommand(state, r, { type: "build", building, x, y });
  if (!result.ok) throw new Error(`${building} en ${x},${y} : ${result.error}`);
}

function village(state: GameState, r: Rules, houses: number): void {
  for (let x = 0; x < 20; x++) build(state, r, "road", x, 2);
  for (let i = 0; i < houses; i++) build(state, r, "house", i * 2, 0);
}

const EXTRA: BuildingRule[] = [
  {
    id: "torg",
    category: "service",
    size: 3,
    cost: 1,
    employees: 0,
    needsRoad: false,
    placement: "land",
    supply: {
      capacity: 100,
      buyLoad: 50,
      carry: 50,
      goods: ["food", "wool", "mead"],
      stalls: true,
    },
  },
  {
    id: "stall_wool",
    category: "service",
    size: 1,
    cost: 1,
    employees: 0,
    needsRoad: false,
    placement: "land",
    stall: "wool",
  },
  {
    id: "store",
    category: "storage",
    size: 1,
    cost: 1,
    employees: 0,
    needsRoad: false,
    placement: "land",
    storage: { resources: ["wood"], capacity: 500 },
  },
];

function rules(): Rules {
  const base = testRules();
  return { ...base, buildings: [...base.buildings, ...EXTRA] };
}

describe("Torg et entrepôts", () => {
  it("le Torg ne vend que les biens dont un étal est bâti contre lui", () => {
    const r = rules();
    const state = flatGame(r);
    applyCommand(state, r, { type: "build", building: "torg", x: 5, y: 5 });
    const torg = state.buildings.find((b) => b.type === "torg")!;
    const rule = r.buildings.find((b) => b.id === "torg")!;
    expect(marketGoods(state, r, torg, rule)).toEqual(["food"]);
    applyCommand(state, r, { type: "build", building: "stall_wool", x: 8, y: 6 });
    expect(marketGoods(state, r, torg, rule)).toEqual(["food", "wool"]);
  });

  it("un entrepôt réglé sur « vider » envoie son stock aux autres par charrette", () => {
    const r = rules();
    const state = flatGame(r);
    for (let x = 0; x < 14; x++) build(state, r, "road", x, 3);
    build(state, r, "store", 2, 2);
    build(state, r, "store", 10, 2);
    const [a, b] = state.buildings.filter((x) => x.type === "store");
    a!.goods.wood = 100;
    applyCommand(state, r, {
      type: "setStorage",
      building: a!.id,
      resource: "wood",
      accept: false,
      empty: true,
    });
    expect(a!.refused).toContain("wood");
    runDays(state, r, 1);
    expect(state.walkers.some((w) => w.kind === "cart") || b!.goods.wood! > 0).toBe(true);
    runDays(state, r, 400);
    expect(a!.goods.wood).toBe(0);
    expect(b!.goods.wood).toBe(100);
    applyCommand(state, r, { type: "setStorage", building: a!.id, resource: "wood", accept: true });
    expect(a!.emptying).toBeUndefined();
    expect(a!.refused).not.toContain("wood");
  });

  it("un entrepôt réglé sur « aller chercher » rapporte la ressource des autres", () => {
    const r = rules();
    const state = flatGame(r);
    for (let x = 0; x < 14; x++) build(state, r, "road", x, 3);
    build(state, r, "store", 2, 2);
    build(state, r, "store", 10, 2);
    const [a, b] = state.buildings.filter((x) => x.type === "store");
    b!.goods.wood = 60;
    applyCommand(state, r, {
      type: "setStorage",
      building: a!.id,
      resource: "wood",
      accept: true,
      fetch: true,
    });
    expect(a!.fetching).toEqual(["wood"]);
    runDays(state, r, 400);
    expect(a!.goods.wood).toBe(60);
    expect(b!.goods.wood).toBe(0);
    applyCommand(state, r, { type: "setStorage", building: a!.id, resource: "wood", accept: true });
    expect(a!.fetching).toBeUndefined();
  });
});

describe("cours du commerce", () => {
  it("les cours bougent, et vendre fait baisser le prix chez l'acheteur", () => {
    const r = rules();
    const make = (sell: boolean) => {
      const state = flatGame(r);
      village(state, r, 1);
      build(state, r, "trading_post", 4, 3);
      state.city.treasury = 1000;
      applyCommand(state, r, { type: "openRoute", city: "port" });
      if (sell)
        applyCommand(state, r, { type: "setTradeOrder", resource: "wood", mode: "sell", keep: 0 });
      state.city.reserve.wood = 500;
      runDays(state, r, r.time.daysPerMonth * 2);
      return state;
    };
    const quiet = make(false);
    const seller = make(true);
    expect(seller.world.traded["port:wood"] ?? 0).toBeGreaterThan(0);
    expect(seller.world.prices?.["port:wood"] ?? 0).toBeLessThan(
      quiet.world.prices?.["port:wood"] ?? 0,
    );
    seller.world.prices = { "port:wood": -20 };
    expect(tradePrice(seller, "port", "wood", 10)).toBe(8);
  });
});
