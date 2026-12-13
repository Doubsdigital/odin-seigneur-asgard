/**
 * Commandes : la SEULE façon de modifier une partie depuis l'extérieur.
 *
 * Interface, IA ou joueur distant envoient tous des commandes. En multijoueur,
 * ce sont elles (et non l'état) qui transitent sur le réseau : chaque machine
 * les applique au même tick et obtient le même résultat.
 */

import { squadHome, squadPath } from "./systems/squad";
import { launchExpedition } from "./systems/expedition";
import {
  RESOURCES,
  buildingCost,
  findBuildingRule,
  findGodRule,
  firstEliteLevel,
  getBuildingRule,
  getDifficulty,
  isRoadType,
} from "./rules";
import type { BuildingRule, Resource, Rules } from "./rules";
import {
  TERRAIN,
  buildingAt,
  isLevel,
  isOpenGround,
  ruinAt,
  hasSanctuary,
  inBounds,
  isEliteHouse,
  terrainAt,
  tileIndex,
} from "./state";
import type { Building, GameState, Terrain } from "./state";
import { refreshRoadAccess } from "./systems/access";
import { takeStock } from "./systems/stock";

export type Command =
  | { type: "build"; building: string; x: number; y: number; rotation?: number }
  | { type: "demolish"; x: number; y: number }
  /** Barrage routier : pose ou retire un barrage sur une case de chemin (les marcheurs errants font demi-tour). */
  | { type: "toggleRoadblock"; x: number; y: number }
  | { type: "setTax"; setting: number }
  | { type: "setWage"; setting: number }
  | { type: "festival"; god: string }
  | { type: "requestHelp"; god: string }
  | { type: "sendOnQuest" }
  | { type: "payTribute" }
  | { type: "openRoute"; city: string }
  | { type: "fulfillRequest" }
  | { type: "sendGift"; city: string }
  | { type: "sendExpedition"; city: string; huscarls: number; drakkars: number }
  | { type: "moveSquad"; x: number; y: number }
  | { type: "recallSquad" }
  | { type: "setTradeOrder"; resource: Resource; mode: "none" | "sell" | "buy"; keep: number }
  /** Entrepôt : accepter ou refuser une ressource (comme les réglages de Zeus). */
  /** `empty` : refuser et faire sortir le stock vers les autres entrepôts (« vider »). */
  | {
      type: "setStorage";
      building: number;
      resource: Resource;
      accept: boolean;
      empty?: boolean;
      /** Accepter ET envoyer les charrettes chercher cette ressource ailleurs. */
      fetch?: boolean;
    };

export type CommandError =
  | "unknownBuilding"
  | "outOfBounds"
  | "blockedTerrain"
  | "slope"
  | "occupied"
  | "notOnShore"
  | "notNearForest"
  | "notNearRock"
  | "notFertile"
  | "notEnoughMoney"
  | "notEnoughMaterials"
  | "unknownGod"
  | "nothingToDemolish"
  | "ruinsInTheWay"
  | "expeditionAway"
  | "unreachable"
  | "alreadyVassal"
  | "notEnoughDrakkars"
  | "notEnoughHuscarls"
  | "notARoad"
  | "invalidTaxSetting"
  | "invalidWageSetting"
  | "noSanctuary"
  | "helpNotReady"
  | "noQuest"
  | "heroNotHere"
  | "noInvasion"
  | "unknownCity"
  | "noTrade"
  | "routeAlreadyOpen"
  | "unknownResource"
  | "noRequest"
  | "notEnoughGoods"
  | "relationTooLow"
  | "notAStorage"
  | "alreadyBuilt";

export type CommandResult = { ok: true } | { ok: false; error: CommandError };

const OK: CommandResult = { ok: true };
const fail = (error: CommandError): CommandResult => ({ ok: false, error });

/** Vérifie si un bâtiment peut être posé (utilisé aussi pour l'aperçu dans l'interface). */
export function canPlace(
  state: GameState,
  rules: Rules,
  buildingId: string,
  x: number,
  y: number,
): CommandResult {
  const rule = findBuildingRule(rules, buildingId);
  if (!rule) return fail("unknownBuilding");
  for (let dy = 0; dy < rule.size; dy++) {
    for (let dx = 0; dx < rule.size; dx++) {
      const tx = x + dx;
      const ty = y + dy;
      if (!inBounds(state, tx, ty)) return fail("outOfBounds");
      const t = terrainAt(state, tx, ty);
      if (rule.placement === "water" ? t !== TERRAIN.Water : !isOpenGround(t))
        return fail("blockedTerrain");
      if (state.occupancy[tileIndex(state, tx, ty)] !== 0) return fail("occupied");
      if (ruinAt(state, tx, ty)) return fail("ruinsInTheWay");
    }
  }
  // Relief : les bâtiments veulent un sol de niveau ; chemins, murs et ponts suivent la pente.
  if (
    !isRoadType(rules, rule.id) &&
    !rule.wall &&
    rule.placement !== "water" &&
    !isLevel(state, x, y, rule.size)
  )
    return fail("slope");
  if (rule.placement === "shore" && !terrainNear(state, rule, x, y, TERRAIN.Water, 1))
    return fail("notOnShore");
  if (rule.placement === "nearForest" && !terrainNear(state, rule, x, y, TERRAIN.Forest, 2))
    return fail("notNearForest");
  if (rule.placement === "nearRock" && !terrainNear(state, rule, x, y, TERRAIN.Rock, 2))
    return fail("notNearRock");
  if (rule.placement === "fertile" && !onFertileLand(state, x, y, rule.size))
    return fail("notFertile");
  if (rule.unique && state.buildings.some((b) => b.type === rule.id)) return fail("alreadyBuilt");
  if (state.city.treasury < buildingCost(rules, rule, state.city.difficulty))
    return fail("notEnoughMoney");
  if (!hasMaterials(state, rule)) return fail("notEnoughMaterials");
  return OK;
}

function hasMaterials(state: GameState, rule: BuildingRule): boolean {
  return RESOURCES.every((r) => state.city.stock[r] >= (rule.materials?.[r] ?? 0));
}

/** Au moins la moitié de l'emprise est-elle sur des prés fertiles ? */
function onFertileLand(state: GameState, x: number, y: number, size: number): boolean {
  let n = 0;
  for (let dy = 0; dy < size; dy++)
    for (let dx = 0; dx < size; dx++) if (terrainAt(state, x + dx, y + dy) === TERRAIN.Meadow) n++;
  return n * 2 >= size * size;
}

/** Un terrain donné se trouve-t-il à `reach` cases au plus de l'emprise ? */
function terrainNear(
  state: GameState,
  rule: BuildingRule,
  x: number,
  y: number,
  terrain: Terrain,
  reach: number,
): boolean {
  for (let ty = y - reach; ty < y + rule.size + reach; ty++) {
    for (let tx = x - reach; tx < x + rule.size + reach; tx++) {
      if (terrainAt(state, tx, ty) === terrain) return true;
    }
  }
  return false;
}

/** Prix d'un barrage routier (comme une petite construction, selon la difficulté). */
export function roadblockCost(rules: Rules, state: GameState): number {
  return Math.max(
    1,
    Math.round((ROADBLOCK_COST * getDifficulty(rules, state.city.difficulty).costPercent) / 100),
  );
}
const ROADBLOCK_COST = 8;

/** Prix du déblaiement d'un tas de ruines. */
export function clearRuinsCost(rules: Rules, state: GameState): number {
  return Math.max(
    1,
    Math.round((5 * getDifficulty(rules, state.city.difficulty).costPercent) / 100),
  );
}

export function validateCommand(state: GameState, rules: Rules, command: Command): CommandResult {
  switch (command.type) {
    case "build":
      return canPlace(state, rules, command.building, command.x, command.y);
    case "demolish":
      if (buildingAt(state, command.x, command.y)) return OK;
      if (!ruinAt(state, command.x, command.y)) return fail("nothingToDemolish");
      return state.city.treasury >= clearRuinsCost(rules, state) ? OK : fail("notEnoughMoney");
    case "toggleRoadblock": {
      const road = buildingAt(state, command.x, command.y);
      if (!road || !isRoadType(rules, road.type)) return fail("notARoad");
      if (road.roadblock) return OK;
      return state.city.treasury >= roadblockCost(rules, state) ? OK : fail("notEnoughMoney");
    }
    case "setTax":
      return Number.isInteger(command.setting) &&
        command.setting >= 0 &&
        command.setting < rules.economy.taxSettings.length
        ? OK
        : fail("invalidTaxSetting");
    case "setWage":
      return Number.isInteger(command.setting) &&
        command.setting >= 0 &&
        command.setting < rules.economy.wageSettings.length
        ? OK
        : fail("invalidWageSetting");
    case "setStorage": {
      const b = state.buildings.find((x) => x.id === command.building);
      const storage = b ? getBuildingRule(rules, b.type).storage : undefined;
      return storage?.resources.includes(command.resource) ? OK : fail("notAStorage");
    }
    case "requestHelp": {
      const god = findGodRule(rules, command.god);
      if (!god?.help) return fail("unknownGod");
      if (!hasSanctuary(state, rules, god.id)) return fail("noSanctuary");
      return state.tick >= (state.helpReady[god.id] ?? 0) ? OK : fail("helpNotReady");
    }
    case "sendOnQuest": {
      const quest = state.quest;
      if (!quest || quest.returns > 0) return fail("noQuest");
      const hero = state.heroes.find((h) => h.id === quest.hero);
      return hero && hero.awayUntil === 0 ? OK : fail("heroNotHere");
    }
    case "payTribute": {
      const inv = state.invasion;
      if (!inv || state.pendingTribute) return fail("noInvasion");
      return state.city.treasury >= inv.tribute ? OK : fail("notEnoughMoney");
    }
    case "openRoute": {
      const c = rules.world.cities.find((x) => x.id === command.city);
      if (!c) return fail("unknownCity");
      if (c.routeCost <= 0 || c.attitude === "rival") return fail("noTrade");
      if (state.world.routes.includes(c.id)) return fail("routeAlreadyOpen");
      const minRelation = rules.world.diplomacy?.minRouteRelation ?? 0;
      if ((state.world.relations[c.id] ?? 50) < minRelation) return fail("relationTooLow");
      return state.city.treasury >= c.routeCost ? OK : fail("notEnoughMoney");
    }
    case "fulfillRequest": {
      const req = state.world.request;
      if (!req) return fail("noRequest");
      return state.city.stock[req.resource] >= req.amount ? OK : fail("notEnoughGoods");
    }
    case "moveSquad":
      if (state.huscarls < 1) return fail("notEnoughHuscarls");
      return squadPath(state, rules, command.x, command.y) ? OK : fail("unreachable");
    case "recallSquad":
      return OK;
    case "sendExpedition": {
      if (!rules.army?.expedition) return fail("unknownCity");
      if (!rules.world.cities.some((c) => c.id === command.city)) return fail("unknownCity");
      if (state.expedition) return fail("expeditionAway");
      if (state.world.vassals?.includes(command.city)) return fail("alreadyVassal");
      const h = Math.floor(command.huscarls);
      const d = Math.floor(command.drakkars);
      if (d < 1 || d > state.drakkars) return fail("notEnoughDrakkars");
      if (h < 1 || h > state.huscarls) return fail("notEnoughHuscarls");
      return h <= d * rules.army.expedition.huscarlsPerDrakkar ? OK : fail("notEnoughDrakkars");
    }
    case "sendGift": {
      const d = rules.world.diplomacy;
      if (!d || !rules.world.cities.some((c) => c.id === command.city)) return fail("unknownCity");
      return state.city.treasury >= d.giftGold ? OK : fail("notEnoughMoney");
    }
    case "setTradeOrder":
      return RESOURCES.includes(command.resource) && command.keep >= 0
        ? OK
        : fail("unknownResource");
    case "festival":
      if (!findGodRule(rules, command.god)) return fail("unknownGod");
      return state.city.treasury >= rules.religion.festivalCost ? OK : fail("notEnoughMoney");
  }
}

/** Valide puis applique une commande. Une commande invalide ne modifie rien. */
export function applyCommand(state: GameState, rules: Rules, command: Command): CommandResult {
  const result = validateCommand(state, rules, command);
  if (!result.ok) return result;

  switch (command.type) {
    case "build":
      placeBuilding(state, rules, command.building, command.x, command.y, false, command.rotation);
      break;
    case "demolish": {
      const target = buildingAt(state, command.x, command.y);
      if (target) removeBuilding(state, target);
      else {
        // Déblayer des ruines : une petite somme, comme dans Zeus.
        const ruin = ruinAt(state, command.x, command.y);
        state.ruins = (state.ruins ?? []).filter((r) => r !== ruin);
        state.city.treasury -= clearRuinsCost(rules, state);
        state.revision++;
      }
      refreshRoadAccess(state, rules);
      break;
    }
    case "toggleRoadblock": {
      const road = buildingAt(state, command.x, command.y)!;
      if (road.roadblock) {
        delete road.roadblock;
      } else {
        state.city.treasury -= roadblockCost(rules, state);
        road.roadblock = true;
      }
      state.revision++;
      break;
    }
    case "setTax":
      state.city.taxSetting = command.setting;
      break;
    case "setWage":
      state.city.wageSetting = command.setting;
      break;
    case "setStorage": {
      const b = state.buildings.find((x) => x.id === command.building);
      if (!b) break;
      b.refused = b.refused.filter((r) => r !== command.resource);
      const emptying = (b.emptying ?? []).filter((r) => r !== command.resource);
      if (!command.accept || command.empty) b.refused.push(command.resource);
      if (command.empty) emptying.push(command.resource);
      if (emptying.length > 0) b.emptying = emptying;
      else delete b.emptying;
      const fetching = (b.fetching ?? []).filter((r) => r !== command.resource);
      if (command.fetch && command.accept && !command.empty) fetching.push(command.resource);
      if (fetching.length > 0) b.fetching = fetching;
      else delete b.fetching;
      break;
    }
    case "requestHelp": {
      const god = findGodRule(rules, command.god);
      if (!god?.help) break;
      state.helpReady[god.id] = state.tick + god.help.cooldownDays * rules.time.ticksPerDay;
      state.pendingHelp.push(god.id);
      break;
    }
    case "sendOnQuest": {
      const quest = state.quest;
      const hero = quest ? state.heroes.find((h) => h.id === quest.hero) : undefined;
      if (!quest || !hero || !rules.quests) break;
      quest.returns = state.tick + rules.quests.travelDays * rules.time.ticksPerDay;
      hero.awayUntil = quest.returns;
      state.pendingQuestStart = true;
      break;
    }
    case "openRoute": {
      const c = rules.world.cities.find((x) => x.id === command.city);
      if (!c) break;
      state.city.treasury -= c.routeCost;
      state.world.routes.push(c.id);
      break;
    }
    case "fulfillRequest": {
      const req = state.world.request;
      const d = rules.world.diplomacy;
      if (!req || !d) break;
      takeStock(state, rules, req.resource, req.amount);
      state.world.pendingFulfilled = true;
      break;
    }
    case "moveSquad": {
      const path = squadPath(state, rules, command.x, command.y);
      if (!path) break;
      const from = state.squad ?? squadHome(state, rules);
      state.squad = { x: from.x, y: from.y, path: path.slice(2) };
      break;
    }
    case "recallSquad":
      state.squad = null;
      break;
    case "sendExpedition":
      launchExpedition(state, rules, command.city, command.huscarls, command.drakkars);
      break;
    case "sendGift": {
      const d = rules.world.diplomacy;
      if (!d) break;
      state.city.treasury -= d.giftGold;
      const gain = Math.floor(d.giftGold / d.giftGoldPerPoint);
      state.world.relations[command.city] = Math.min(
        100,
        (state.world.relations[command.city] ?? 50) + gain,
      );
      break;
    }
    case "setTradeOrder":
      if (command.mode === "none") delete state.world.orders[command.resource];
      else
        state.world.orders[command.resource] = {
          mode: command.mode,
          keep: Math.floor(command.keep),
        };
      break;
    case "payTribute":
      if (state.invasion) {
        state.city.treasury -= state.invasion.tribute;
        state.pendingTribute = true;
      }
      break;
    case "festival": {
      const r = rules.religion;
      state.city.treasury -= r.festivalCost;
      state.gods[command.god] = Math.min(
        r.maxFavor,
        (state.gods[command.god] ?? 0) + r.festivalFavor,
      );
      break;
    }
  }
  return OK;
}

/** Pose un bâtiment (déjà validé). `free` : sans payer (route d'entrée du début de partie). */
export function placeBuilding(
  state: GameState,
  rules: Rules,
  type: string,
  x: number,
  y: number,
  free = false,
  rotation = 0,
): void {
  const rule = getBuildingRule(rules, type);
  const building: Building = {
    id: state.nextBuildingId++,
    type,
    x,
    y,
    size: rule.size,
    ...(rotation % 4 !== 0 ? { rotation: ((rotation % 4) + 4) % 4 } : {}),
    hasRoad: false,
    workers: 0,
    onStrike: false,
    level: 0,
    residents: 0,
    sick: 0,
    neglectDays: 0,
    needsMet: [],
    appeal: 0,
    refused: [],
    risk: 0,
    delivering: false,
    stored: 0,
    access: {},
    laborUntil: 0,
    incoming: 0,
    nextWalkerTick: 0,
    goods: {},
    pantry: 0,
    growth: 0,
    noSource: false,
    built: {},
  };
  if (isEliteHouse(building, rules)) building.level = Math.max(0, firstEliteLevel(rules));
  state.buildings.push(building);
  for (let dy = 0; dy < rule.size; dy++) {
    for (let dx = 0; dx < rule.size; dx++) {
      state.occupancy[tileIndex(state, x + dx, y + dy)] = building.id;
    }
  }
  if (!free) {
    state.city.treasury -= buildingCost(rules, rule, state.city.difficulty);
    for (const r of RESOURCES) {
      const amount = rule.materials?.[r] ?? 0;
      if (amount > 0) takeStock(state, rules, r, amount);
    }
  }
  // Une souche sous le bâtiment ne repoussera pas.
  for (let dy = 0; dy < rule.size; dy++) {
    for (let dx = 0; dx < rule.size; dx++) {
      const index = tileIndex(state, x + dx, y + dy);
      if (state.terrain[index] === TERRAIN.Stump) state.terrain[index] = TERRAIN.Grass;
    }
  }
  state.revision++;
  refreshRoadAccess(state, rules);
}

/** Retire un bâtiment (démolition, émeute…). Ses habitants quittent la cité. */
export function removeBuilding(state: GameState, building: Building): void {
  for (let dy = 0; dy < building.size; dy++) {
    for (let dx = 0; dx < building.size; dx++) {
      state.occupancy[tileIndex(state, building.x + dx, building.y + dy)] = 0;
    }
  }
  state.buildings = state.buildings.filter((b) => b.id !== building.id);
  state.revision++;
}
