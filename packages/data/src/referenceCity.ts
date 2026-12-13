/**
 * Cité de référence : un plan de construction « raisonnable », joué
 * automatiquement par les tests d'équilibrage et par `pnpm simulate`.
 *
 * Si l'équilibrage change et que cette cité ne survit plus, c'est le signe
 * qu'un joueur normal n'y arriverait pas non plus.
 */

import {
  TERRAIN,
  applyCommand,
  buildingAt,
  buildingCost,
  cityDefense,
  layRoad,
  removeBuilding,
  tileIndex,
} from "@odin/core";
import type { GameState, Resource, Rules } from "@odin/core";

export interface PlannedBuild {
  building: string;
  x: number;
  y: number;
}

/** Carte de test : herbe, rivage à l'ouest, prés fertiles au sud-ouest, forêt et rochers à l'est. */
export function prepareReferenceMap(state: GameState, rules: Rules): void {
  state.terrain = state.terrain.map(() => TERRAIN.Grass);
  delete state.elevation;
  const set = (x: number, y: number, t: (typeof TERRAIN)[keyof typeof TERRAIN]): void => {
    state.terrain[tileIndex(state, x, y)] = t;
  };
  for (let y = 0; y < state.height; y++) {
    set(0, y, TERRAIN.Water);
    set(1, y, TERRAIN.Water);
  }
  for (let y = 0; y < 10; y++) for (let x = 40; x < 46; x++) set(x, y, TERRAIN.Forest);
  for (let y = 16; y < 26; y++) for (let x = 40; x < 46; x++) set(x, y, TERRAIN.Rock);
  // Prés fertiles au sud-ouest, pour les fermes d'orge.
  for (let y = 23; y < 32; y++) for (let x = 2; x < 20; x++) set(x, y, TERRAIN.Meadow);
  // Route d'entrée propre à cette carte : de l'est (rangée 27) vers le nord (colonne 39).
  for (const b of [...state.buildings]) removeBuilding(state, b);
  const tiles: Array<[number, number]> = [];
  for (let x = state.width - 1; x >= 39; x--) tiles.push([x, 27]);
  for (let y = 26; y >= 0; y--) tiles.push([39, y]);
  layRoad(state, rules, tiles);
  state.entry = { x: state.width - 1, y: 27 };
  state.exit = { x: 39, y: 0 };
}

/** Plan dans l'ordre de priorité : on ne construit que quand l'or et les matériaux suffisent. */
export function referencePlan(): PlannedBuild[] {
  const plan: PlannedBuild[] = [];
  const add = (building: string, x: number, y: number): void => {
    plan.push({ building, x, y });
  };
  const road = (x0: number, x1: number, y: number): void => {
    for (let x = x0; x <= x1; x++) add("road", x, y);
  };

  // Ossature : quatre rues, une rue industrielle et une rue ouest.
  road(2, 36, 10);
  road(2, 36, 14);
  road(2, 36, 5);
  road(2, 36, 27);
  for (let y = 0; y <= 27; y++) add("road", 39, y);
  // Rue ouest qui relie tous les quartiers : les recruteurs des fermes trouvent les maisons.
  for (let y = 5; y <= 27; y++) add("road", 2, y);
  for (let x = 37; x <= 38; x++) {
    // Les rues rejoignent la rue industrielle (x = 39) : porteurs et acheteurs passent.
    for (const y of [5, 10, 14, 27]) add("road", x, y);
  }

  // Premier quartier : maisons, puits, bois, nourriture.
  for (let x = 4; x <= 14; x += 2) add("house", x, 8);
  add("well", 5, 7);
  add("well", 11, 7);
  add("woodcutter", 37, 6);
  add("storehouse", 37, 12);
  add("barley_farm", 4, 28);
  add("barley_farm", 8, 28);
  add("granary", 16, 24);
  add("market", 6, 15);
  add("quarry", 37, 18);
  add("woodcutter", 37, 3);
  // La halle du roi : sans percepteur, pas d'impôt ; le guet évite les incendies.
  add("royal_hall", 16, 15);
  add("watch_house", 3, 9);
  add("watch_house", 34, 15);
  add("watch_house", 19, 26);
  add("watch_house", 38, 2);
  // Laine : les maisons de rondins en ont besoin.
  add("sheepfold", 20, 28);

  // Deuxième vague.
  for (let x = 4; x <= 14; x += 2) add("house", x, 11);
  add("well", 5, 13);
  add("well", 11, 13);
  add("barley_farm", 12, 28);
  add("healer_hut", 10, 15);
  add("temple_odin", 4, 2);
  add("woodcutter", 37, 0);
  add("trading_post", 2, 3);
  add("storehouse", 33, 6);
  add("watch_house", 9, 13);

  // Troisième vague : la ville s'étend vers l'est.
  for (let x = 16; x <= 26; x += 2) add("house", x, 8);
  for (let x = 16; x <= 26; x += 2) add("house", x, 11);
  add("well", 17, 7);
  add("well", 23, 7);
  add("well", 17, 13);
  add("well", 23, 13);
  add("watch_house", 28, 9);
  add("watch_house", 21, 13);
  add("watch_house", 27, 6);
  add("watch_house", 38, 26);
  add("barley_farm", 4, 24);
  add("barley_farm", 8, 24);
  add("sealer", 2, 28);
  add("market", 20, 15);
  add("market", 30, 11);
  add("healer_hut", 24, 15);
  add("mead_hall", 13, 15);
  add("guard_post", 28, 15);
  add("temple_thor", 12, 2);
  add("temple_freyja", 20, 2);
  add("quarry", 37, 21);
  add("iron_mine", 37, 24);
  add("barley_farm", 16, 28);
  add("guard_post", 28, 4);
  // Industrie : miel → hydromel, fer → armes (les armes équipent la halle des guerriers).
  add("apiary", 28, 28);
  add("mead_brewery", 31, 28);
  add("smithy", 34, 28);
  add("warrior_hall", 30, 15);

  // Quartier des notables : une rue, des jardins, un sauna et les skaldes.
  road(2, 36, 21);
  add("well", 4, 22);
  add("well", 10, 22);
  for (const x of [5, 7, 9, 11, 13, 14]) add("garden", x, 22);
  add("manor", 4, 18);
  add("manor", 7, 18);
  add("manor", 10, 18);
  add("market", 19, 22);
  add("healer_hut", 21, 22);
  add("watch_house", 15, 22);
  add("watch_house", 26, 26);
  add("watch_house", 33, 26);
  add("sauna", 13, 19);
  add("skald_hall", 16, 18);
  add("runestone", 6, 23);
  add("runestone", 12, 23);
  add("garden", 8, 23);
  add("garden", 14, 23);
  // Phase C : sanctuaires bâtis par étapes, au nord, près des temples.
  add("sanctuary_thor", 23, 1);
  add("sanctuary_odin", 30, 1);
  // Un marché sur la rue nord : la marchande du sud passait rarement devant
  // la première rangée de maisons.
  add("market", 7, 6);
  // Halles de héros entre les temples.
  add("hall_sigurd", 8, 2);
  add("hall_brynhild", 16, 2);
  // Phase C3 : chantier naval au sud-ouest, relié par une ruelle entre les champs.
  for (let y = 28; y <= 31; y++) add("road", 7, y);
  road(2, 6, 31);
  add("shipyard", 2, 32);
  return plan;
}

/** Ordres de vente de la cité de référence : on garde de quoi construire et s'armer. */
const SELL_ORDERS: Array<[Resource, number]> = [
  ["wood", 300],
  ["wool", 100],
  ["honey", 100],
  ["mead", 100],
  ["oil", 100],
  ["weapons", 150],
];
/** Or gardé de côté pour les salaires (on ne construit pas en dessous). */
const SAFETY_RESERVE = 250;
const ROUTES = ["kaupang", "hedeby", "birka"];

/**
 * Joue le plan comme un joueur : construit ce qui est abordable, dans l'ordre,
 * et reconstruit ce que les monstres, la foudre ou les émeutes ont détruit.
 */
export class ReferenceBuilder {
  private readonly plan = referencePlan();

  /** Bâtiments du plan absents de la carte. */
  remaining(state: GameState): number {
    return this.plan.filter((p) => !isBuilt(state, p)).length;
  }

  /** Construit dans l'ordre et s'arrête au premier bâtiment trop cher (pour respecter les priorités). */
  buildAffordable(state: GameState, rules: Rules): void {
    // Comme un joueur : envoie le héros dès qu'un dieu demande une quête.
    if (state.quest && state.quest.returns === 0)
      applyCommand(state, rules, { type: "sendOnQuest" });
    // Commerce : vendre les surplus, ouvrir les routes les plus utiles dès qu'on peut.
    if (Object.keys(state.world.orders).length === 0) {
      for (const [resource, keep] of SELL_ORDERS) {
        applyCommand(state, rules, { type: "setTradeOrder", resource, mode: "sell", keep });
      }
    }
    // Bois et pierre : vendus seulement quand le plan est fini (on en a besoin pour bâtir).
    if (!state.world.orders.stone && this.remaining(state) === 0) {
      for (const resource of ["wood", "stone"] as const) {
        applyCommand(state, rules, { type: "setTradeOrder", resource, mode: "sell", keep: 500 });
      }
    }
    const year = rules.time.ticksPerDay * rules.time.daysPerMonth * rules.time.monthsPerYear;
    for (const city of state.tick < year ? [] : ROUTES) {
      const rule = rules.world.cities.find((c) => c.id === city);
      if (
        rule &&
        !state.world.routes.includes(city) &&
        state.city.treasury >= rule.routeCost + 2500
      )
        applyCommand(state, rules, { type: "openRoute", city });
    }
    // Livre les demandes des cités dès que le stock le permet.
    const req = state.world.request;
    if (req && state.city.stock[req.resource] >= req.amount + 50)
      applyCommand(state, rules, { type: "fulfillRequest" });
    // Pillards trop forts pour la garnison : on paie le tribut si le trésor le permet.
    if (state.invasion && cityDefense(state, rules) < state.invasion.strength)
      applyCommand(state, rules, { type: "payTribute" });
    for (const next of this.plan) {
      if (isBuilt(state, next)) continue;
      // Comme un joueur prudent : garder une réserve pour les salaires.
      const rule = rules.buildings.find((b) => b.id === next.building);
      if (
        rule &&
        next.building !== rules.roadBuildingId &&
        next.building !== rules.houseBuildingId &&
        next.building !== "watch_house" &&
        state.city.treasury - buildingCost(rules, rule, state.city.difficulty) < SAFETY_RESERVE
      )
        return;
      const result = applyCommand(state, rules, { type: "build", ...next });
      if (
        !result.ok &&
        (result.error === "notEnoughMoney" || result.error === "notEnoughMaterials")
      ) {
        return;
      }
    }
  }
}

function isBuilt(state: GameState, p: PlannedBuild): boolean {
  const b = buildingAt(state, p.x, p.y);
  return b !== undefined && b.type === p.building && b.x === p.x && b.y === p.y;
}
