/** Jalon 1 (ressources, porteurs, hiver, commerce) et Jalon 2 (dieux, monstres, objectifs). */

import { describe, expect, it } from "vitest";
import { TERRAIN, applyCommand, buildingAt, canPlace, step, tileIndex } from "../src";
import type { GameEvent, GameState, Rules } from "../src";
import { flatGame, runDays, testRules } from "./fixtures";

function build(state: GameState, rules: Rules, building: string, x: number, y: number): void {
  const result = applyCommand(state, rules, { type: "build", building, x, y });
  if (!result.ok) throw new Error(`${building} en ${x},${y} : ${result.error}`);
}

/** Route en y = 2 et maisons au-dessus. */
function village(state: GameState, rules: Rules, houses: number): void {
  for (let x = 0; x < 20; x++) build(state, rules, "road", x, 2);
  for (let i = 0; i < houses; i++) build(state, rules, "house", i * 2, 0);
}

function collect(state: GameState, rules: Rules, ticks: number): GameEvent[] {
  const events: GameEvent[] = [];
  for (let i = 0; i < ticks; i++) events.push(...step(state, rules).events);
  return events;
}

describe("ressources et porteurs", () => {
  it("un bûcheron doit être près d'une forêt", () => {
    const rules = testRules();
    const state = flatGame(rules);
    expect(canPlace(state, rules, "woodcutter", 5, 5)).toEqual({
      ok: false,
      error: "notNearForest",
    });
    state.terrain[tileIndex(state, 7, 5)] = TERRAIN.Forest;
    expect(canPlace(state, rules, "woodcutter", 5, 5)).toEqual({ ok: true });
  });

  it("une culture doit être posée sur une terre fertile", () => {
    const rules = testRules();
    const farm = rules.buildings.find((b) => b.id === "farm")!;
    farm.placement = "fertile";
    const state = flatGame(rules);
    expect(canPlace(state, rules, "farm", 5, 5)).toEqual({ ok: false, error: "notFertile" });
    // Au moins la moitié de l'emprise en prés suffit.
    for (let dy = 0; dy < farm.size; dy++)
      for (let dx = 0; dx < farm.size; dx++)
        if ((dy * farm.size + dx) * 2 < farm.size * farm.size)
          state.terrain[tileIndex(state, 5 + dx, 5 + dy)] = TERRAIN.Meadow;
    expect(canPlace(state, rules, "farm", 5, 5)).toEqual({ ok: true });
  });

  it("la construction consomme des matériaux", () => {
    const rules = testRules();
    const state = flatGame(rules);
    build(state, rules, "temple", 0, 0);
    expect(state.city.stock.stone).toBe(30);
    build(state, rules, "temple", 2, 0);
    expect(canPlace(state, rules, "temple", 4, 0)).toEqual({
      ok: false,
      error: "notEnoughMaterials",
    });
  });

  it("les porteurs livrent à pied à l'entrepôt ; sans entrepôt joignable, rien n'arrive", () => {
    const rules = testRules();
    const state = flatGame(rules);
    state.terrain[tileIndex(state, 0, 4)] = TERRAIN.Forest;
    village(state, rules, 2);
    build(state, rules, "woodcutter", 1, 3);
    runDays(state, rules, 15);
    expect(state.city.stock.wood).toBe(100);
    expect(buildingAt(state, 1, 3)?.delivering).toBe(false);
    expect(buildingAt(state, 1, 3)?.stored).toBeGreaterThan(0);

    build(state, rules, "granary", 8, 3);
    let sawCarrier = false;
    for (let i = 0; i < 20; i++) {
      step(state, rules);
      sawCarrier ||= state.walkers.some((w) => w.kind === "carrier");
    }
    expect(sawCarrier).toBe(true);
    expect(buildingAt(state, 1, 3)?.delivering).toBe(true);
    expect(state.city.stock.wood).toBeGreaterThan(100);
  });
});

describe("hiver", () => {
  const winterRules = (): Rules => {
    const base = testRules();
    return testRules({
      seasons: { ...base.seasons, winterMonths: [0, 1], coldMoodPenalty: 30 },
    });
  };

  it("les maisons brûlent du bois ; sans bois, la cité a froid", () => {
    const rules = winterRules();
    const state = flatGame(rules);
    village(state, rules, 2);
    runDays(state, rules, 2);
    expect(state.city.stock.wood).toBeLessThan(100);
    expect(state.city.cold).toBe(false);

    state.city.stock.wood = 0;
    const events = collect(state, rules, 1).map((e) => e.type);
    expect(events).toContain("cold");
    expect(state.city.moodTarget).toBeLessThan(50);
  });

  it("annonce le début et la fin de l'hiver", () => {
    const rules = winterRules();
    const state = flatGame(rules);
    const days = rules.time.daysPerMonth * rules.time.monthsPerYear;
    const events = collect(state, rules, days + 1).map((e) => e.type);
    expect(events).toContain("winterEnded");
    expect(events).toContain("winterStarted");
  });
});

describe("commerce", () => {
  it("sans route ouverte, le comptoir ne vend rien", () => {
    const rules = testRules();
    const state = flatGame(rules);
    village(state, rules, 1);
    build(state, rules, "trading_post", 4, 3);
    applyCommand(state, rules, { type: "setTradeOrder", resource: "wood", mode: "sell", keep: 10 });
    runDays(state, rules, rules.time.daysPerMonth);
    expect(state.city.lastMonth.trade).toBe(0);
  });

  it("vend le surplus à la cité partenaire, dans sa limite annuelle", () => {
    const rules = testRules();
    const state = flatGame(rules);
    village(state, rules, 1);
    build(state, rules, "trading_post", 4, 3);
    state.city.treasury = 1000;
    expect(applyCommand(state, rules, { type: "openRoute", city: "port" }).ok).toBe(true);
    expect(state.city.treasury).toBe(950);
    expect(applyCommand(state, rules, { type: "openRoute", city: "port" }).ok).toBe(false);
    expect(applyCommand(state, rules, { type: "openRoute", city: "foe" }).ok).toBe(false);
    applyCommand(state, rules, { type: "setTradeOrder", resource: "wood", mode: "sell", keep: 10 });
    const wood = state.city.stock.wood;
    runDays(state, rules, rules.time.daysPerMonth);
    // Le port n'achète que 40 bois par an, à 2 pièces.
    expect(state.city.lastMonth.trade).toBe(80);
    expect(state.city.stock.wood).toBe(wood - 40);
    runDays(state, rules, rules.time.daysPerMonth);
    expect(state.city.lastMonth.trade).toBe(0);
  });

  it("achète jusqu'au niveau voulu", () => {
    const rules = testRules();
    const state = flatGame(rules);
    village(state, rules, 1);
    build(state, rules, "trading_post", 4, 3);
    state.city.treasury = 1000;
    build(state, rules, "granary", 10, 3);
    applyCommand(state, rules, { type: "openRoute", city: "port" });
    const stone = state.city.stock.stone;
    applyCommand(state, rules, {
      type: "setTradeOrder",
      resource: "stone",
      mode: "buy",
      keep: stone + 20,
    });
    runDays(state, rules, rules.time.daysPerMonth);
    expect(state.city.stock.stone).toBe(stone + 20);
    expect(state.city.lastMonth.trade).toBe(-60);
  });
});

describe("dieux", () => {
  it("un temple nourrit la faveur, l'oubli la fait baisser", () => {
    const rules = testRules();
    const state = flatGame(rules);
    runDays(state, rules, 5);
    expect(state.gods.thor).toBe(45);
    village(state, rules, 1);
    build(state, rules, "temple", 4, 1);
    runDays(state, rules, 5);
    expect(state.gods.thor).toBe(55);
  });

  it("une fête coûte de l'or et rapporte de la faveur", () => {
    const rules = testRules();
    const state = flatGame(rules);
    expect(applyCommand(state, rules, { type: "festival", god: "thor" })).toEqual({ ok: true });
    expect(state.gods.thor).toBe(70);
    expect(state.city.treasury).toBe(10_000 - 100);
    expect(applyCommand(state, rules, { type: "festival", god: "loki" })).toEqual({
      ok: false,
      error: "unknownGod",
    });
  });

  it("un dieu délaissé frappe la cité de sa foudre", () => {
    const base = testRules();
    const rules = testRules({ religion: { ...base.religion, eventPerMille: 1000 } });
    const state = flatGame(rules);
    village(state, rules, 1);
    build(state, rules, "trading_post", 4, 3);
    state.gods.thor = 0;
    const events = collect(state, rules, rules.time.daysPerMonth);
    expect(events.find((e) => e.type === "wrath")).toMatchObject({
      god: "thor",
      effect: "lightning",
    });
    expect(buildingAt(state, 4, 3)).toBeUndefined();
  });
});

describe("monstres", () => {
  const monsterRules = (): Rules => {
    const base = testRules();
    return testRules({
      monsterSettings: { ...base.monsterSettings, firstYear: 1, attackPerMille: 1000 },
    });
  };

  it("un monstre détruit les bâtiments qu'il atteint", () => {
    const rules = monsterRules();
    const state = flatGame(rules);
    village(state, rules, 3);
    const events = collect(state, rules, rules.time.daysPerMonth + 40);
    expect(events.map((e) => e.type)).toContain("monsterAppeared");
    expect(events.map((e) => e.type)).toContain("monsterDestroyed");
  });

  it("les guerriers abattent le monstre", () => {
    const rules = monsterRules();
    const state = flatGame(rules);
    village(state, rules, 1);
    state.monsters.push({ id: 99, type: "troll", x: 10, y: 10, hp: 10, progress: 0, destroyed: 0 });
    build(state, rules, "warriors", 10, 13); // à 3 cases : il frappe avant d'être atteint
    const events = collect(state, rules, 2);
    expect(events).toContainEqual({ type: "monsterSlain", monster: "troll", by: "warriors" });
    expect(state.monstersSlain).toBe(1);
  });

  it("Thor foudroie le monstre dès son arrivée si sa faveur est assez haute", () => {
    const base = monsterRules();
    const thor = base.gods[0]!;
    const rules = { ...base, gods: [{ ...thor, slaysMonstersAbove: 80 }] };
    const state = flatGame(rules);
    village(state, rules, 1);
    state.gods.thor = 100; // la faveur s'érode d'un point par jour : 90 au bout d'un mois
    const events = collect(state, rules, rules.time.daysPerMonth);
    expect(events).toContainEqual({
      type: "monsterSlain",
      monster: "troll",
      by: "god",
      god: "thor",
    });
    expect(state.monsters).toHaveLength(0);
  });
});

describe("objectifs", () => {
  it("tous les objectifs atteints donnent la victoire", () => {
    const rules = testRules({
      objectives: [
        { id: "pop", kind: "population", target: 20 },
        { id: "roads", kind: "building", building: "road", count: 20 },
      ],
    });
    const state = flatGame(rules);
    village(state, rules, 2);
    const events = collect(state, rules, 3).map((e) => e.type);
    expect(events.filter((e) => e === "objectiveCompleted")).toHaveLength(2);
    expect(events).toContain("victory");
    expect(state.outcome).toBe("won");
  });

  it("une cité vidée de ses habitants est perdue", () => {
    const rules = testRules({ defeatAfterPopulation: 10 });
    const state = flatGame(rules);
    village(state, rules, 1);
    runDays(state, rules, 2);
    applyCommand(state, rules, { type: "demolish", x: 0, y: 0 });
    const events = collect(state, rules, 1).map((e) => e.type);
    expect(events).toContain("defeat");
    expect(state.outcome).toBe("lost");
  });
});

describe("personnages", () => {
  /** Règles où le marché est porté par une marchande qui marche. */
  const roamingRules = (): Rules => {
    const base = testRules();
    return testRules({
      buildings: base.buildings.map((b) =>
        b.id === "market"
          ? {
              ...b,
              service: undefined,
              employees: 0,
              roamer: { service: "market" as const, range: 6 },
            }
          : b,
      ) as Rules["buildings"],
    });
  };

  it("les colons arrivent à pied avant de s'installer", () => {
    const rules = testRules();
    const state = flatGame(rules);
    village(state, rules, 1);
    step(state, rules);
    expect(state.walkers.some((w) => w.kind === "settler")).toBe(true);
    expect(state.city.population).toBe(0);
    runDays(state, rules, 5);
    expect(state.city.population).toBe(10);
  });

  it("seules les maisons devant lesquelles passe la marchande reçoivent le marché", () => {
    const rules = roamingRules();
    const state = flatGame(rules);
    // Rue courte à gauche avec marché et maison ; maison isolée sur une autre rue, loin.
    for (let x = 0; x < 6; x++) build(state, rules, "road", x, 2);
    for (let x = 14; x < 20; x++) build(state, rules, "road", x, 2);
    build(state, rules, "house", 0, 0);
    build(state, rules, "house", 16, 0);
    build(state, rules, "market", 4, 1);
    runDays(state, rules, 10);
    expect(buildingAt(state, 0, 0)?.access.market).toBeGreaterThan(state.tick);
    expect(buildingAt(state, 16, 0)?.access.market).toBeUndefined();
  });

  it("un atelier sans maison sur le chemin de son recruteur n'a pas d'ouvriers", () => {
    const rules = testRules();
    const state = flatGame(rules);
    village(state, rules, 2);
    // Ferme sur une rue séparée, sans maison.
    for (let x = 0; x < 6; x++) build(state, rules, "road", x, 20);
    build(state, rules, "farm", 0, 21);
    runDays(state, rules, 30);
    expect(buildingAt(state, 0, 21)?.workers).toBe(0);
    expect(state.city.jobs).toBe(0);
  });
});
