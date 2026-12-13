/**
 * Les personnages qui font vivre la cité. Leurs déplacements portent les effets :
 *
 * - **ouvrier** (bûcheron, chasseur, pêcheur, carrier, mineur) : marche jusqu'à
 *   un arbre, un cerf, la rive ou un rocher, travaille sur place, puis rapporte
 *   sa charge à l'atelier ; **fermier** : travaille les sillons, la récolte mûrit
 *   au fil de son travail ;
 * - **porteur** : emporte la production d'un atelier jusqu'à un entrepôt précis
 *   par les chemins ; la ressource n'entre dans cet entrepôt qu'à son arrivée ;
 * - **acheteur** du marché ou d'un atelier : va chercher un bien au grenier ou à
 *   l'entrepôt (nourriture, laine, huile, hydromel ; miel pour la brasserie…) ;
 * - **marcheur de service** (marchande, guérisseuse, skalde, prêtre) : flâne dans
 *   les rues ; seules les maisons devant lesquelles il passe sont servies. La
 *   marchande dépose la nourriture de son panier dans les maisons ;
 * - **recruteur** : un atelier n'a d'ouvriers que si son recruteur a trouvé des
 *   maisons habitées sur son chemin ;
 * - **colon** : marche jusqu'à sa maison et ne s'y installe qu'en arrivant ;
 *   **émigrant** : repart vers le bord de la carte.
 *
 * Tout est entier et déterministe (les choix passent par le RNG de la partie).
 */

import { nextInt } from "../rng";
import {
  HOUSE_GOODS,
  MAX_PERFORMERS,
  getBuildingRule,
  getHousingLevel,
  isWinterMonth,
  isRoadType,
} from "../rules";
import type { BuildingRule, GatherRule, Resource, Rules } from "../rules";
import { TERRAIN, buildingAt, isHouse, terrainAt, tileIndex } from "../state";
import type { Animal, Building, GameState, Walker, WalkerKind } from "../state";
import { dateFromTick } from "../time";
import { DIRECTIONS, accessTiles, findRoadPath, isRoad, roadNeighbours } from "../world/roads";
import { findWalkPath, footprintTiles } from "../world/walk";
import { efficiencyPercent } from "./labour";
import { avenuesToPave } from "./paving";
import { goodsPerRound } from "./food";
import { fellTree } from "./nature";
import { depositInto, storageSpace, syncStock, takeStock } from "./stock";

type ById = Map<number, Building>;

interface Tick {
  byId: ById;
  winter: boolean;
}

export function updateWalkers(state: GameState, rules: Rules): void {
  const ctx: Tick = {
    byId: new Map(state.buildings.map((b) => [b.id, b])),
    winter: isWinterMonth(rules, dateFromTick(state.tick, rules).month),
  };
  spawnWalkers(state, rules, ctx);
  const alive: Walker[] = [];
  for (const w of state.walkers) {
    if (moveWalker(state, rules, w, ctx)) alive.push(w);
  }
  state.walkers = alive;
  // Un cerf dont le chasseur a disparu redevient libre.
  if (state.animals.some((a) => a.hunted)) {
    const ids = new Set(alive.map((w) => w.id));
    for (const a of state.animals) if (a.hunted && !ids.has(a.hunted)) a.hunted = 0;
  }
}

// --- Règles d'atelier ---------------------------------------------------------

/** Réserve maximale d'un atelier avant que ses ouvriers ne s'arrêtent. */
export function storedCap(rules: Rules, b: Building): number {
  const production = getBuildingRule(rules, b.type).production;
  const base = rules.walkers.carrierLoad * rules.walkers.maxStored;
  return Math.max(base, (production?.gather?.load ?? 0) * 2);
}

function workTicks(gather: GatherRule, winterPercent: number): number {
  return Math.ceil((gather.workTicks * 100) / Math.max(1, winterPercent));
}

// --- Sorties -----------------------------------------------------------------

function spawnWalkers(state: GameState, rules: Rules, ctx: Tick): void {
  const out = new Map<number, Map<WalkerKind, number>>();
  for (const w of state.walkers) {
    if (!w.home) continue;
    const kinds = out.get(w.home) ?? new Map<WalkerKind, number>();
    kinds.set(w.kind, (kinds.get(w.kind) ?? 0) + 1);
    out.set(w.home, kinds);
  }
  const W = rules.walkers;

  for (const b of state.buildings) {
    if (isRoadType(rules, b.type) || isHouse(b, rules) || b.onStrike) continue;
    if (!b.hasRoad) continue;
    const rule = getBuildingRule(rules, b.type);
    const busy = out.get(b.id);
    const count = (k: WalkerKind): number => busy?.get(k) ?? 0;

    if (
      rule.employees > 0 &&
      count("recruiter") === 0 &&
      b.laborUntil - state.tick < W.laborAccessTicks / 2
    ) {
      launchRecruiter(state, rules, b);
    }
    if (rule.roamer && count("service") === 0 && state.tick >= b.nextWalkerTick) {
      if (efficiencyPercent(b, rules) >= 50) launchService(state, rules, b);
    }
    if (
      rule.school &&
      count("trainee") === 0 &&
      state.tick >= b.nextWalkerTick &&
      efficiencyPercent(b, rules) >= 50
    ) {
      launchTrainee(state, rules, b, rule.school.venues);
    }
    if (count("buyer") === 0 && efficiencyPercent(b, rules) >= 50) {
      launchBuyerIfNeeded(state, rules, b, rule);
    }
    if (rule.storage && count("cart") === 0 && efficiencyPercent(b, rules) >= 50) {
      launchCart(state, rules, b, ctx.byId);
    }
    const gather = rule.production?.gather;
    if (gather) spawnGatherer(state, rules, b, gather, count("gatherer"), ctx);
    if (rule.production && count("carrier") < W.maxCarriers && b.stored >= W.carrierLoad) {
      const path = pathToStorage(state, rules, b, ctx.byId);
      b.delivering = path !== null;
      if (path) {
        b.stored -= W.carrierLoad;
        const w = newWalker(state, rules, "carrier", b.id, path[0]!, path[1]!);
        w.path = path.slice(2);
        w.resource = rule.production.resource;
        w.amount = W.carrierLoad;
        state.walkers.push(w);
      }
    }
  }
}

function launchRoamer(
  state: GameState,
  rules: Rules,
  b: Building,
  kind: "recruiter" | "service",
  range: number,
): Walker | null {
  const doors = accessTiles(state, rules, b);
  if (doors.length === 0) return null;
  const w = newWalker(state, rules, kind, b.id, doors[0]!, doors[1]!);
  w.steps = range;
  state.walkers.push(w);
  return w;
}

/**
 * Le recruteur se rend au quartier habité le plus proche par les chemins (il
 * recrute en passant devant les maisons), puis rentre. Sans maison joignable,
 * il flâne au hasard.
 */
function launchRecruiter(state: GameState, rules: Rules, b: Building): void {
  const targets: number[] = [];
  for (const h of state.buildings) {
    if (h.residents > 0 && isHouse(h, rules)) targets.push(...accessTiles(state, rules, h));
  }
  const doors = accessTiles(state, rules, b);
  const path = findRoadPath(state, rules, doors, targets, rules.walkers.maxCarrierPath);
  if (!path) {
    launchRoamer(state, rules, b, "recruiter", rules.walkers.recruiterRange);
    return;
  }
  const w = newWalker(state, rules, "recruiter", b.id, path[0]!, path[1]!);
  w.path = path.slice(2);
  state.walkers.push(w);
}

/** Venues qui ont encore de la place pour un élève. */
function venueWants(b: Building, venues: readonly string[]): boolean {
  return venues.includes(b.type) && b.hasRoad && (b.performers ?? 0) < MAX_PERFORMERS;
}

/** L'école envoie un élève formé au lieu de spectacle joignable le plus proche. */
function launchTrainee(state: GameState, rules: Rules, b: Building, venues: string[]): void {
  const targets: number[] = [];
  for (const v of state.buildings) {
    if (venueWants(v, venues)) targets.push(...accessTiles(state, rules, v));
  }
  const path = findRoadPath(
    state,
    rules,
    accessTiles(state, rules, b),
    targets,
    rules.walkers.maxCarrierPath,
  );
  if (!path) return;
  const w = newWalker(state, rules, "trainee", b.id, path[0]!, path[1]!);
  w.path = path.slice(2);
  state.walkers.push(w);
  b.nextWalkerTick = state.tick + rules.walkers.restTicks * 2;
}

/** Arrivé au lieu de spectacle, l'élève y entre : une représentation de plus en réserve. */
function stepTrainee(state: GameState, rules: Rules, w: Walker, byId: ById): boolean {
  if (followPath(w)) return true;
  const home = byId.get(w.home);
  const venues = home ? getBuildingRule(rules, home.type).school?.venues : undefined;
  if (!venues) return false;
  const venue = adjacentBuilding(state, w, (b) => venueWants(b, venues));
  if (venue) venue.performers = (venue.performers ?? 0) + 1;
  return false;
}

function launchService(state: GameState, rules: Rules, b: Building): void {
  const rule = getBuildingRule(rules, b.type);
  if (!rule.roamer) return;
  // Les percepteurs d'une maison du collecteur ne sortent que si la halle du roi existe.
  const requires = rule.roamer.requires;
  if (requires && !state.buildings.some((x) => x.type === requires)) return;
  // La marchande d'un marché approvisionné ne sort qu'avec un panier garni.
  const stalls = rule.supply ? marketGoods(state, rules, b, rule) : [];
  if (rule.supply && stalls.every((g) => (b.goods[g] ?? 0) <= 0)) return;
  // Lieu de spectacle : il faut un artiste formé par une école.
  if (rule.roamer.performers && (b.performers ?? 0) <= 0) return;
  const w = launchRoamer(state, rules, b, "service", rule.roamer.range);
  if (!w) return;
  if (rule.roamer.performers) b.performers = (b.performers ?? 0) - 1;
  w.service = rule.roamer.service;
  if (rule.supply) {
    const cargo: Partial<Record<Resource, number>> = {};
    for (const g of stalls) {
      const amount = Math.min(b.goods[g] ?? 0, rule.supply.carry);
      if (amount <= 0) continue;
      b.goods[g] = (b.goods[g] ?? 0) - amount;
      cargo[g] = amount;
    }
    w.cargo = cargo;
  }
}

/**
 * Étals d'un marché : les biens qu'il vend (nourriture par défaut). Le Torg,
 * comme l'agora de Zeus, ne vend que les biens dont un étal est bâti contre lui.
 */
export function marketGoods(
  state: GameState,
  rules: Rules,
  b: Building,
  rule: BuildingRule,
): Resource[] {
  const goods = rule.supply?.goods ?? ["food"];
  if (!rule.supply?.stalls) return goods;
  const built = new Set<Resource>(["food"]);
  for (const o of state.buildings) {
    const stall = getBuildingRule(rules, o.type).stall;
    if (!stall) continue;
    const touches =
      o.x <= b.x + b.size && o.x + o.size >= b.x && o.y <= b.y + b.size && o.y + o.size >= b.y;
    if (touches) built.add(stall);
  }
  return goods.filter((g) => built.has(g));
}

/** Place prévue pour un bien dans un marché ou un atelier de transformation. */
function buyerCapacity(
  state: GameState,
  rules: Rules,
  rule: BuildingRule,
  resource: Resource,
  b: Building,
): number {
  const sanctuary = rule.sanctuary?.materials[resource];
  if (sanctuary) return sanctuary - (b.built[resource] ?? 0);
  if (rule.supply && marketGoods(state, rules, b, rule).includes(resource))
    return rule.supply.capacity;
  if (rule.production?.input?.resource === resource) return rule.production.input.capacity;
  if (rule.paving && resource === "stone") return rule.paving.capacity;
  return 0;
}

/**
 * Marché : l'acheteur va chercher le bien le moins fourni de ses étals.
 * Atelier de transformation : il va chercher sa matière première.
 */
function launchBuyerIfNeeded(
  state: GameState,
  rules: Rules,
  b: Building,
  rule: BuildingRule,
): void {
  const wanted: Array<[Resource, number]> = [];
  if (rule.supply) {
    const supply = rule.supply;
    for (const g of marketGoods(state, rules, b, rule)) {
      wanted.push([g, g === "food" ? supply.buyLoad : (supply.goodsLoad ?? supply.buyLoad)]);
    }
  }
  const input = rule.production?.input;
  if (input) wanted.push([input.resource, input.buyLoad]);
  // Sanctuaire en chantier : bois, pierre… jusqu'à ce que tout soit livré.
  if (rule.sanctuary) {
    for (const r of Object.keys(rule.sanctuary.materials) as Resource[]) {
      wanted.push([r, rule.sanctuary.buyLoad]);
    }
  }
  // Guilde des tailleurs de pierre : sa pierre, s'il reste des avenues à paver.
  if (rule.paving && avenuesToPave(state, rules, b, rule.paving.range).length > 0)
    wanted.push(["stone", rule.paving.buyLoad]);
  wanted.sort((x, y) => (b.goods[x[0]] ?? 0) - (b.goods[y[0]] ?? 0));
  for (const [resource, load] of wanted) {
    const room = buyerCapacity(state, rules, rule, resource, b) - (b.goods[resource] ?? 0);
    if (room <= 0 || (load > room && !rule.sanctuary)) continue;
    if (state.city.stock[resource] - state.city.reserve[resource] <= 0) continue;
    if (launchBuyer(state, rules, b, resource, Math.min(load, room))) return;
  }
}

function launchBuyer(
  state: GameState,
  rules: Rules,
  home: Building,
  resource: Resource,
  load: number,
): boolean {
  const targets: number[] = [];
  for (const s of state.buildings) {
    if ((s.goods[resource] ?? 0) <= 0 || !getBuildingRule(rules, s.type).storage) continue;
    targets.push(...accessTiles(state, rules, s));
  }
  if (targets.length === 0) return false;
  const path = findRoadPath(
    state,
    rules,
    accessTiles(state, rules, home),
    targets,
    rules.walkers.maxCarrierPath,
  );
  if (!path) return false;
  const w = newWalker(state, rules, "buyer", home.id, path[0]!, path[1]!);
  w.path = path.slice(2);
  w.resource = resource;
  w.target = load;
  state.walkers.push(w);
  return true;
}

/** Un ouvrier sort travailler s'il en manque dehors et que la réserve n'est pas pleine. */
function spawnGatherer(
  state: GameState,
  rules: Rules,
  b: Building,
  gather: GatherRule,
  out: number,
  ctx: Tick,
): void {
  if (state.tick < b.nextWalkerTick) return;
  const production = getBuildingRule(rules, b.type).production!;
  const season = ctx.winter ? (production.winterPercent ?? 100) : 100;
  const efficiency = efficiencyPercent(b, rules);
  if (season <= 0 || efficiency <= 0) return;
  if (out >= Math.ceil((gather.gatherers * efficiency) / 100)) return;
  if (b.stored >= storedCap(rules, b)) return;
  b.nextWalkerTick = state.tick + rules.walkers.ticksPerTile * 3;

  if (gather.source === "field") {
    const tiles = footprintTiles(b);
    const start = nextInt(state, tiles.length / 2) * 2;
    const w = newWalker(state, rules, "gatherer", b.id, tiles[start]!, tiles[start + 1]!);
    w.target = randomFieldTile(state, b);
    w.resource = production.resource;
    state.walkers.push(w);
    return;
  }

  const spot = findWorkSpot(state, rules, b, gather);
  b.noSource = spot === null;
  if (!spot) {
    b.nextWalkerTick = state.tick + rules.time.ticksPerDay * 2;
    return;
  }
  const w = newWalker(state, rules, "gatherer", b.id, spot.path[0]!, spot.path[1]!);
  w.path = spot.path.slice(2);
  w.target = spot.target;
  w.resource = production.resource;
  state.walkers.push(w);
  if (spot.animal) spot.animal.hunted = w.id;
}

function randomFieldTile(state: GameState, b: Building): number {
  return tileIndex(state, b.x + nextInt(state, b.size), b.y + nextInt(state, b.size));
}

interface WorkSpot {
  path: number[];
  /** Case de l'arbre / du rocher / de l'eau, ou id du cerf. */
  target: number;
  animal?: Animal;
}

/** Trajet à pied vers la source la plus proche (arbre libre, rocher, rive, cerf). */
function findWorkSpot(
  state: GameState,
  rules: Rules,
  b: Building,
  gather: GatherRule,
): WorkSpot | null {
  const from = footprintTiles(b);
  if (gather.source === "game") {
    const prey = new Map<number, Animal>();
    for (const a of state.animals) if (!a.hunted) prey.set(tileIndex(state, a.x, a.y), a);
    if (prey.size === 0) return null;
    let found: Animal | undefined;
    const path = findWalkPath(
      state,
      rules,
      from,
      (x, y) => {
        for (const [dx, dy] of [[0, 0], ...DIRECTIONS] as const) {
          const a = prey.get(tileIndex(state, x + dx, y + dy));
          if (a && inside(state, x + dx, y + dy)) {
            found = a;
            return true;
          }
        }
        return false;
      },
      gather.range,
      b,
    );
    return path && found ? { path, target: found.id, animal: found } : null;
  }

  const wanted =
    gather.source === "forest"
      ? TERRAIN.Forest
      : gather.source === "rock"
        ? TERRAIN.Rock
        : TERRAIN.Water;
  // Deux bûcherons n'abattent pas le même arbre.
  const reserved = new Set<number>();
  if (gather.source === "forest") {
    for (const w of state.walkers)
      if (w.kind === "gatherer" && w.resource === "wood") reserved.add(w.target);
  }
  let target = -1;
  const path = findWalkPath(
    state,
    rules,
    from,
    (x, y) => {
      for (const [dx, dy] of DIRECTIONS) {
        if (terrainAt(state, x + dx, y + dy) !== wanted) continue;
        const index = tileIndex(state, x + dx, y + dy);
        if (reserved.has(index)) continue;
        target = index;
        return true;
      }
      return false;
    },
    gather.range,
    b,
  );
  return path && target >= 0 ? { path, target } : null;
}

function inside(state: GameState, x: number, y: number): boolean {
  return x >= 0 && y >= 0 && x < state.width && y < state.height;
}

/** Trajet par les chemins vers l'entrepôt le plus proche qui a de la place. */
export function pathToStorage(
  state: GameState,
  rules: Rules,
  producer: Building,
  byId?: ById,
): number[] | null {
  const resource = getBuildingRule(rules, producer.type).production?.resource;
  if (!resource) return null;
  return findRoadPath(
    state,
    rules,
    accessTiles(state, rules, producer),
    storageDoors(state, rules, resource, byId),
    rules.walkers.maxCarrierPath,
  );
}

/** Portes des entrepôts en service qui ont de la place pour cette ressource. */
function storageDoors(state: GameState, rules: Rules, resource: Resource, byId?: ById): number[] {
  const targets: number[] = [];
  for (const s of byId ? byId.values() : state.buildings) {
    if (storageSpace(rules, s, resource) <= 0 || s.onStrike) continue;
    if (efficiencyPercent(s, rules) < 50) continue;
    targets.push(...accessTiles(state, rules, s));
  }
  return targets;
}

function newWalker(
  state: GameState,
  rules: Rules,
  kind: WalkerKind,
  home: number,
  x: number,
  y: number,
): Walker {
  // La première « arrivée » a lieu au tick suivant, sur la case de départ.
  return {
    id: state.nextWalkerId++,
    kind,
    home,
    x,
    y,
    nx: x,
    ny: y,
    progress: rules.walkers.ticksPerTile - 1,
    path: [],
    steps: 0,
    px: x,
    py: y,
    returning: false,
    amount: 0,
    target: 0,
    work: 0,
  };
}

// --- Colons et émigrants ------------------------------------------------------

/** Point du bord de la carte le plus proche d'un bâtiment. */
function nearestEdge(state: GameState, b: Building): [number, number] {
  const candidates: Array<[number, number, number]> = [
    [b.x, 0, b.y],
    [b.x, state.height - 1, state.height - 1 - b.y],
    [0, b.y, b.x],
    [state.width - 1, b.y, state.width - 1 - b.x],
  ];
  let best = candidates[0]!;
  for (const c of candidates) if (c[2] < best[2]) best = c;
  return [best[0], best[1]];
}

/** Un groupe de colons part du bord de la carte vers cette maison. */
export function sendSettlers(state: GameState, rules: Rules, house: Building, count: number): void {
  const [ex, ey] = state.entry ? [state.entry.x, state.entry.y] : nearestEdge(state, house);
  const w = newWalker(state, rules, "settler", 0, ex, ey);
  if (state.entry) {
    // Par les routes depuis l'entrée jusqu'à la porte de la maison.
    const path = findRoadPath(state, rules, [ex, ey], accessTiles(state, rules, house), 4000);
    if (path) w.path = path.slice(2);
  }
  w.target = house.id;
  w.amount = count;
  house.incoming += count;
  state.walkers.push(w);
}

/**
 * Un marchand étranger entre par la route d'entrée, passe au comptoir et
 * repart par la sortie (le commerce lui-même se règle chaque mois).
 */
export function sendTrader(state: GameState, rules: Rules, post: Building): void {
  const entry = state.entry;
  const exit = state.exit;
  if (!entry || !exit) return;
  const doors = accessTiles(state, rules, post);
  const inbound = findRoadPath(state, rules, [entry.x, entry.y], doors, 4000);
  if (!inbound) return;
  const last = inbound.slice(-2);
  const outbound = findRoadPath(state, rules, last, [exit.x, exit.y], 4000) ?? [];
  const w = newWalker(state, rules, "trader", post.id, entry.x, entry.y);
  w.path = [...inbound.slice(2), ...outbound.slice(2)];
  state.walkers.push(w);
}

/** Des habitants mécontents quittent la cité à pied (effet visuel : ils sont déjà partis). */
export function sendEmigrants(
  state: GameState,
  rules: Rules,
  house: Building,
  count: number,
): void {
  const w = newWalker(state, rules, "emigrant", 0, house.x, house.y);
  const exit = state.exit;
  const road = exit
    ? findRoadPath(state, rules, accessTiles(state, rules, house), [exit.x, exit.y], 4000)
    : null;
  if (road) {
    // Par les routes jusqu'à la sortie de la carte.
    w.x = road[0]!;
    w.y = road[1]!;
    w.path = road.slice(2);
    w.target = 1;
  } else {
    w.path = exit ? [exit.x, exit.y] : nearestEdge(state, house);
  }
  w.amount = count;
  state.walkers.push(w);
}

// --- Déplacement ------------------------------------------------------------------

/** Fait avancer un marcheur d'un tick. Renvoie faux quand il disparaît. */
function moveWalker(state: GameState, rules: Rules, w: Walker, ctx: Tick): boolean {
  if (w.work > 0) {
    // Au travail sur place (hache, arc, canne, pic, faucille).
    w.work--;
    return w.work > 0 || finishWork(state, rules, w, ctx);
  }
  w.progress++;
  if (w.progress < rules.walkers.ticksPerTile) return true;
  w.progress = 0;
  w.px = w.x;
  w.py = w.y;
  w.x = w.nx;
  w.y = w.ny;

  switch (w.kind) {
    case "carrier":
      return stepCarrier(state, rules, w, ctx.byId);
    case "buyer":
      return stepBuyer(state, rules, w, ctx.byId);
    case "trainee":
      return stepTrainee(state, rules, w, ctx.byId);
    case "gatherer":
      return stepGatherer(state, rules, w, ctx);
    case "service":
    case "recruiter":
      return stepRoamer(state, rules, w, ctx.byId);
    case "settler":
      return stepSettler(state, rules, w, ctx.byId);
    case "emigrant":
      if (w.target === 1) return followPath(w);
      return stepTowards(w, w.path[0] ?? 0, w.path[1] ?? 0);
    case "trader":
      return followPath(w);
    case "cart":
      return stepCart(state, rules, w, ctx.byId);
  }
}

/** Portes de chemin d'un bâtiment, sous forme d'ensemble d'ids de cases. */
function doorSet(state: GameState, rules: Rules, b: Building): Set<number> {
  const doors = accessTiles(state, rules, b);
  const out = new Set<number>();
  for (let i = 0; i < doors.length; i += 2) out.add(tileIndex(state, doors[i]!, doors[i + 1]!));
  return out;
}

/** Garde les cases [x, y, …] qui ne sont pas dans `skip`. */
function withoutDoors(state: GameState, tiles: number[], skip: Set<number>): number[] {
  const out: number[] = [];
  for (let i = 0; i < tiles.length; i += 2) {
    if (!skip.has(tileIndex(state, tiles[i]!, tiles[i + 1]!))) out.push(tiles[i]!, tiles[i + 1]!);
  }
  return out;
}

/** Entrepôt qui veut garder cette ressource (on ne vient pas la lui reprendre). */
function keeps(b: Building, r: Resource): boolean {
  return b.fetching?.includes(r) ?? false;
}

/**
 * Charrette d'entrepôt (comme Zeus) : d'abord « vider » (elle emporte la
 * ressource vers un autre entrepôt qui a de la place), sinon « aller chercher »
 * (elle va la prendre dans un autre entrepôt et la rapporte).
 */
function launchCart(state: GameState, rules: Rules, b: Building, byId: ById): void {
  const doors = accessTiles(state, rules, b);
  if (doors.length === 0) return;
  const own = doorSet(state, rules, b);
  const from: [number, number] = [doors[0]!, doors[1]!];
  const load = rules.walkers.carrierLoad;
  for (const r of b.emptying ?? []) {
    const amount = Math.min(load, b.goods[r] ?? 0);
    if (amount <= 0) continue;
    const targets = withoutDoors(state, storageDoors(state, rules, r, byId), own);
    const path = findRoadPath(state, rules, from, targets, rules.walkers.maxCarrierPath);
    if (!path) continue;
    b.goods[r] = (b.goods[r] ?? 0) - amount;
    const w = newWalker(state, rules, "cart", b.id, path[0]!, path[1]!);
    w.path = path.slice(2);
    w.resource = r;
    w.amount = amount;
    w.target = 0;
    state.walkers.push(w);
    syncStock(state, rules);
    return;
  }
  for (const r of b.fetching ?? []) {
    if (storageSpace(rules, b, r) <= 0) continue;
    const sources: number[] = [];
    for (const s of byId.values()) {
      if (
        s === b ||
        keeps(s, r) ||
        (s.goods[r] ?? 0) <= 0 ||
        !getBuildingRule(rules, s.type).storage
      )
        continue;
      sources.push(...accessTiles(state, rules, s));
    }
    const path = findRoadPath(
      state,
      rules,
      from,
      withoutDoors(state, sources, own),
      rules.walkers.maxCarrierPath,
    );
    if (!path) continue;
    const w = newWalker(state, rules, "cart", b.id, path[0]!, path[1]!);
    w.path = path.slice(2);
    w.resource = r;
    w.amount = 0;
    w.target = 1;
    state.walkers.push(w);
    return;
  }
}

function stepCart(state: GameState, rules: Rules, w: Walker, byId: ById): boolean {
  if (followPath(w)) return true;
  const home = byId.get(w.home);
  const r = w.resource;
  if (!home || !r) return false;
  if (w.returning) {
    arriveHome(state, rules, w, home);
    return false;
  }
  if (w.target === 1) {
    // « Aller chercher » : elle charge dans l'entrepôt voisin et rentre.
    const src = adjacentBuilding(
      state,
      w,
      (b) =>
        b !== home &&
        !keeps(b, r) &&
        (b.goods[r] ?? 0) > 0 &&
        getBuildingRule(rules, b.type).storage !== undefined,
    );
    if (src) {
      const taken = Math.min(
        rules.walkers.carrierLoad,
        src.goods[r] ?? 0,
        storageSpace(rules, home, r),
      );
      src.goods[r] = (src.goods[r] ?? 0) - taken;
      w.amount = taken;
      syncStock(state, rules);
    }
    return startReturn(state, rules, w, byId);
  }
  // « Vider » : elle décharge dans l'entrepôt voisin, ou cherche plus loin s'il est plein.
  const storage = adjacentBuilding(state, w, (b) => b !== home && storageSpace(rules, b, r) > 0);
  w.amount = depositInto(state, rules, storage, r, w.amount);
  if (w.amount > 0) {
    const targets = withoutDoors(
      state,
      storageDoors(state, rules, r, byId),
      doorSet(state, rules, home),
    );
    const path = findRoadPath(state, rules, [w.x, w.y], targets, rules.walkers.maxCarrierPath);
    if (path && path.length > 2) {
      w.path = path.slice(2);
      return followPath(w);
    }
  }
  return startReturn(state, rules, w, byId);
}

function followPath(w: Walker): boolean {
  if (w.path.length < 2) return false;
  w.nx = w.path.shift()!;
  w.ny = w.path.shift()!;
  return true;
}

/** Bâtiment voisin de la case du marcheur qui satisfait `test`. */
function adjacentBuilding(
  state: GameState,
  w: Walker,
  test: (b: Building) => boolean,
): Building | undefined {
  for (const [dx, dy] of DIRECTIONS) {
    const b = buildingAt(state, w.x + dx, w.y + dy);
    if (b && test(b)) return b;
  }
  return undefined;
}

function stepCarrier(state: GameState, rules: Rules, w: Walker, byId: ById): boolean {
  if (followPath(w)) return true;
  if (!w.returning) {
    // Arrivé à l'entrepôt : la marchandise y entre réellement.
    const resource = w.resource;
    if (resource) {
      const storage = adjacentBuilding(state, w, (b) => storageSpace(rules, b, resource) > 0);
      w.amount = depositInto(state, rules, storage, resource, w.amount);
      if (w.amount > 0) {
        // Entrepôt plein : il cherche un autre entrepôt qui a de la place.
        const path = findRoadPath(
          state,
          rules,
          [w.x, w.y],
          storageDoors(state, rules, resource, byId),
          rules.walkers.maxCarrierPath,
        );
        if (path && path.length > 2) {
          w.path = path.slice(2);
          return followPath(w);
        }
      }
    }
    return startReturn(state, rules, w, byId);
  }
  // De retour avec une charge qu'aucun entrepôt n'a pu prendre : elle reste à l'atelier.
  const home = byId.get(w.home);
  if (home && w.amount > 0) home.stored = Math.min(storedCap(rules, home), home.stored + w.amount);
  return false;
}

function stepBuyer(state: GameState, rules: Rules, w: Walker, byId: ById): boolean {
  if (followPath(w)) return true;
  const home = byId.get(w.home);
  const resource = w.resource;
  if (!home || !resource) return false;
  if (!w.returning) {
    // Au grenier ou à l'entrepôt : remplit son chariot.
    const store = adjacentBuilding(
      state,
      w,
      (b) => (b.goods[resource] ?? 0) > 0 && getBuildingRule(rules, b.type).storage !== undefined,
    );
    if (store) {
      const room =
        buyerCapacity(state, rules, getBuildingRule(rules, home.type), resource, home) -
        (home.goods[resource] ?? 0);
      const taken = Math.max(0, Math.min(w.target, store.goods[resource] ?? 0, room));
      store.goods[resource] = (store.goods[resource] ?? 0) - taken;
      w.amount = taken;
      syncStock(state, rules);
    }
    return startReturn(state, rules, w, byId);
  }
  arriveHome(state, rules, w, home);
  return false;
}

function stepRoamer(state: GameState, rules: Rules, w: Walker, byId: ById): boolean {
  const home = byId.get(w.home);
  if (!home) return false;
  if (!isRoad(state, rules, w.x, w.y)) return false;
  // Le marcheur sert aussi sur le chemin du retour.
  serve(state, rules, w, home, byId);
  if (w.returning) {
    if (followPath(w)) return true;
    arriveHome(state, rules, w, home);
    return false;
  }

  // Trajet fixé (recruteur vers le quartier habité) : il le suit puis rentre.
  if (followPath(w)) return true;
  if (w.steps <= 0) return startReturn(state, rules, w, byId);
  w.steps--;

  // Les barrages routiers renvoient les marcheurs errants (pas les porteurs).
  const all = roadNeighbours(state, rules, w.x, w.y);
  const options: number[] = [];
  for (let i = 0; i < all.length; i += 2) {
    if (!buildingAt(state, all[i]!, all[i + 1]!)?.roadblock) options.push(all[i]!, all[i + 1]!);
  }
  const forward: number[] = [];
  for (let i = 0; i < options.length; i += 2) {
    if (options[i] !== w.px || options[i + 1] !== w.py) forward.push(options[i]!, options[i + 1]!);
  }
  const choices = forward.length > 0 ? forward : options;
  if (choices.length === 0) return startReturn(state, rules, w, byId);
  const pick = choices.length > 2 ? leastRecentExit(state, home, w, choices) : 0;
  w.nx = choices[pick]!;
  w.ny = choices[pick + 1]!;
  return true;
}

/** Index de la direction (dans DIRECTIONS) qui mène de (x, y) à (nx, ny). */
function directionIndex(x: number, y: number, nx: number, ny: number): number {
  return DIRECTIONS.findIndex(([dx, dy]) => x + dx === nx && y + dy === ny);
}

/**
 * Au carrefour : la sortie que les marcheurs de ce bâtiment ont prise le moins
 * récemment (au hasard entre les ex aequo). On note le passage dans les deux
 * sens, pour que le retour par la même rue compte aussi.
 */
function leastRecentExit(state: GameState, home: Building, w: Walker, choices: number[]): number {
  const memo = (home.crossings ??= {});
  const here = tileIndex(state, w.x, w.y);
  let best = Infinity;
  const ties: number[] = [];
  for (let i = 0; i < choices.length; i += 2) {
    const t = memo[`${here}:${directionIndex(w.x, w.y, choices[i]!, choices[i + 1]!)}`] ?? -1;
    if (t < best) {
      best = t;
      ties.length = 0;
    }
    if (t === best) ties.push(i);
  }
  const pick = ties.length > 1 ? ties[nextInt(state, ties.length)]! : ties[0]!;
  const nx = choices[pick]!;
  const ny = choices[pick + 1]!;
  const dir = directionIndex(w.x, w.y, nx, ny);
  memo[`${here}:${dir}`] = state.tick;
  memo[`${tileIndex(state, nx, ny)}:${(dir + 2) % 4}`] = state.tick;
  return pick;
}

function startReturn(state: GameState, rules: Rules, w: Walker, byId: ById): boolean {
  const home = byId.get(w.home);
  if (!home) return false;
  const path = findRoadPath(state, rules, [w.x, w.y], accessTiles(state, rules, home), 200);
  if (!path) {
    arriveHome(state, rules, w, home);
    return false;
  }
  w.returning = true;
  w.path = path.slice(2);
  if (followPath(w)) return true;
  arriveHome(state, rules, w, home);
  return false;
}

/** Retour au bâtiment : l'acheteur décharge, la marchande rapporte le reste de son panier. */
function arriveHome(state: GameState, rules: Rules, w: Walker, home: Building): void {
  if ((w.kind === "buyer" || w.kind === "cart") && w.resource) {
    home.goods[w.resource] = (home.goods[w.resource] ?? 0) + w.amount;
    w.amount = 0;
    if (w.kind === "cart") syncStock(state, rules);
  }
  if (w.cargo) {
    for (const [r, n] of Object.entries(w.cargo) as Array<[Resource, number]>) {
      home.goods[r] = (home.goods[r] ?? 0) + n;
    }
    w.cargo = {};
  }
  if (w.kind === "service" || w.kind === "recruiter") {
    home.nextWalkerTick = state.tick + rules.walkers.restTicks;
  }
}

/** Effet d'un marcheur sur les maisons autour de sa case. */
function serve(state: GameState, rules: Rules, w: Walker, home: Building, byId: ById): void {
  const reach = rules.walkers.reach;
  const seen = new Set<number>();
  for (let dy = -reach; dy <= reach; dy++) {
    for (let dx = -reach; dx <= reach; dx++) {
      const x = w.x + dx;
      const y = w.y + dy;
      if (x < 0 || y < 0 || x >= state.width || y >= state.height) continue;
      const id = state.occupancy[y * state.width + x] ?? 0;
      if (!id || seen.has(id)) continue;
      seen.add(id);
      const b = byId.get(id);
      if (!b) continue;
      // Le veilleur du guet inspecte tous les bâtiments, pas seulement les maisons.
      if (w.kind === "service" && w.service === "fire") {
        b.risk = 0;
        if (b.damage) b.damage = 0;
        continue;
      }
      if (!isHouse(b, rules)) continue;
      if (w.kind === "service" && w.service) {
        b.access[w.service] = state.tick + rules.walkers.serviceAccessTicks;
        if (w.service === "market") feedHouse(state, rules, w, home, b);
      } else if (w.kind === "recruiter" && b.residents > 0) {
        home.laborUntil = state.tick + rules.walkers.laborAccessTicks;
      }
    }
  }
}

/**
 * La marchande remplit le garde-manger de la maison (jusqu'à `pantryDays` jours)
 * et y dépose laine, huile et hydromel (quelques tournées de consommation d'avance).
 */
function feedHouse(
  state: GameState,
  rules: Rules,
  w: Walker,
  market: Building,
  house: Building,
): void {
  if (house.residents <= 0) return;
  const daily = Math.ceil(house.residents / rules.food.residentsPerFoodUnit);
  const wanted = daily * (rules.food.pantryDays ?? 20) - house.pantry;
  if (getBuildingRule(rules, market.type).supply) {
    const cargo = w.cargo ?? {};
    const food = Math.max(0, Math.min(wanted, cargo.food ?? 0));
    if (food > 0) {
      cargo.food = (cargo.food ?? 0) - food;
      house.pantry += food;
    }
    for (const good of HOUSE_GOODS) {
      const round = goodsPerRound(rules, house.residents, good);
      const want = round * (rules.goods?.stockRounds ?? 2) - (house.goods[good] ?? 0);
      const given = Math.max(0, Math.min(want, cargo[good] ?? 0));
      if (given <= 0) continue;
      cargo[good] = (cargo[good] ?? 0) - given;
      house.goods[good] = (house.goods[good] ?? 0) + given;
    }
  } else if (wanted > 0) {
    // Marché sans acheteur (règles simplifiées) : puise directement dans le stock.
    house.pantry += takeStock(state, rules, "food", wanted);
  }
}

// --- Ouvriers ---------------------------------------------------------------------

function stepGatherer(state: GameState, rules: Rules, w: Walker, ctx: Tick): boolean {
  const home = ctx.byId.get(w.home);
  const gather = home ? getBuildingRule(rules, home.type).production?.gather : undefined;
  if (!home || !gather) return false;
  const production = getBuildingRule(rules, home.type).production!;
  const season = ctx.winter ? (production.winterPercent ?? 100) : 100;

  if (gather.source === "field") {
    const tx = w.target % state.width;
    const ty = Math.floor(w.target / state.width);
    if (w.x === tx && w.y === ty) {
      if (season <= 0) return false;
      w.work = workTicks(gather, season);
      return true;
    }
    return stepTowards(w, tx, ty);
  }

  if (followPath(w)) return true;
  if (w.returning) {
    home.stored = Math.min(storedCap(rules, home), home.stored + w.amount);
    w.amount = 0;
    return false;
  }
  // Arrivé sur place : la source est-elle toujours là ?
  if (gather.source === "game") {
    const prey = state.animals.find((a) => a.id === w.target);
    if (!prey || prey.hunted !== w.id) return walkHome(state, rules, w, home);
  } else if (gather.source === "forest" && state.terrain[w.target] !== TERRAIN.Forest) {
    return walkHome(state, rules, w, home);
  }
  w.work = workTicks(gather, season);
  return true;
}

/** Fin du travail sur place : arbre abattu, cerf tué, pierre taillée, sillon labouré. */
function finishWork(state: GameState, rules: Rules, w: Walker, ctx: Tick): boolean {
  const home = ctx.byId.get(w.home);
  const gather = home ? getBuildingRule(rules, home.type).production?.gather : undefined;
  if (!home || !gather) return false;

  switch (gather.source) {
    case "field": {
      home.growth++;
      if (home.growth >= (gather.sessions ?? 1)) {
        home.growth = 0;
        home.stored = Math.min(storedCap(rules, home), home.stored + gather.load);
      }
      // Le fermier continue tant que la ferme tourne (et rentre en hiver).
      const production = getBuildingRule(rules, home.type).production!;
      const season = ctx.winter ? (production.winterPercent ?? 100) : 100;
      const wanted = Math.ceil((gather.gatherers * efficiencyPercent(home, rules)) / 100);
      const farmers = state.walkers.filter((o) => o.home === home.id && o.kind === "gatherer");
      if (season <= 0 || home.onStrike || farmers.length > wanted) return false;
      if (home.stored >= storedCap(rules, home)) return false;
      w.target = randomFieldTile(state, home);
      return true;
    }
    case "forest":
      fellTree(state, rules, w.target);
      break;
    case "game":
      state.animals = state.animals.filter((a) => a.id !== w.target);
      break;
    default:
      break;
  }
  w.amount = gather.load;
  return walkHome(state, rules, w, home);
}

function walkHome(state: GameState, rules: Rules, w: Walker, home: Building): boolean {
  const own = new Set<number>();
  for (let i = 0; i < home.size * home.size; i++) {
    own.add(tileIndex(state, home.x + (i % home.size), home.y + Math.floor(i / home.size)));
  }
  const path = findWalkPath(
    state,
    rules,
    [w.x, w.y],
    (x, y) => own.has(tileIndex(state, x, y)),
    200,
    home,
  );
  w.returning = true;
  w.target = 0;
  if (path) {
    w.path = path.slice(2);
    if (followPath(w)) return true;
  }
  // Déjà sur place (ou chemin coupé) : dépose directement.
  home.stored = Math.min(storedCap(rules, home), home.stored + w.amount);
  return false;
}

// --- Colons ---------------------------------------------------------------------

function stepSettler(state: GameState, rules: Rules, w: Walker, byId: ById): boolean {
  const house = byId.get(w.target);
  if (!house) return false;
  if (followPath(w)) return true;
  const tx = Math.max(house.x, Math.min(house.x + house.size - 1, w.x));
  const ty = Math.max(house.y, Math.min(house.y + house.size - 1, w.y));
  if (tx === w.x && ty === w.y) {
    const capacity = getHousingLevel(rules, house.level).capacity;
    house.incoming = Math.max(0, house.incoming - w.amount);
    house.residents = Math.min(capacity, house.residents + w.amount);
    return false;
  }
  w.nx = w.x + Math.sign(tx - w.x);
  w.ny = w.y + Math.sign(ty - w.y);
  return true;
}

function stepTowards(w: Walker, tx: number, ty: number): boolean {
  if (w.x === tx && w.y === ty) return false;
  w.nx = w.x + Math.sign(tx - w.x);
  w.ny = w.y + Math.sign(ty - w.y);
  return true;
}
