/**
 * Les personnages qui font vivre la cité. Leurs déplacements portent les effets :
 *
 * - **porteur** : emporte la production d'un atelier jusqu'à un entrepôt par les
 *   chemins ; la ressource n'entre dans le stock qu'à son arrivée ;
 * - **marcheur de service** (marchande, guérisseuse, skalde, prêtre) : flâne dans
 *   les rues ; seules les maisons devant lesquelles il passe reçoivent le service ;
 * - **recruteur** : un atelier n'a d'ouvriers que si son recruteur a trouvé des
 *   maisons habitées sur son chemin ;
 * - **colon** : marche depuis le bord de la carte jusqu'à sa maison et ne s'y
 *   installe qu'en arrivant ; **émigrant** : repart vers le bord de la carte.
 *
 * Tout est entier et déterministe (les choix aux carrefours passent par le RNG
 * de la partie).
 */

import { nextInt } from "../rng";
import { getBuildingRule, getHousingLevel } from "../rules";
import type { Rules } from "../rules";
import { isHouse } from "../state";
import type { Building, GameState, Walker, WalkerKind } from "../state";
import { accessTiles, findRoadPath, isRoad, roadNeighbours } from "../world/roads";
import { efficiencyPercent } from "./labour";

type ById = Map<number, Building>;

export function updateWalkers(state: GameState, rules: Rules): void {
  const byId: ById = new Map(state.buildings.map((b) => [b.id, b]));
  spawnWalkers(state, rules, byId);
  const alive: Walker[] = [];
  for (const w of state.walkers) {
    if (moveWalker(state, rules, w, byId)) alive.push(w);
  }
  state.walkers = alive;
}

// --- Sorties -----------------------------------------------------------------

function spawnWalkers(state: GameState, rules: Rules, byId: ById): void {
  const out = new Map<number, Set<WalkerKind>>();
  const carriers = new Map<number, number>();
  for (const w of state.walkers) {
    if (!w.home) continue;
    const kinds = out.get(w.home) ?? new Set<WalkerKind>();
    kinds.add(w.kind);
    out.set(w.home, kinds);
    if (w.kind === "carrier") carriers.set(w.home, (carriers.get(w.home) ?? 0) + 1);
  }
  const W = rules.walkers;

  for (const b of state.buildings) {
    if (b.type === rules.roadBuildingId || isHouse(b, rules.houseBuildingId) || b.onStrike)
      continue;
    if (!b.hasRoad) continue;
    const rule = getBuildingRule(rules, b.type);
    const busy = out.get(b.id);

    if (
      rule.employees > 0 &&
      !busy?.has("recruiter") &&
      b.laborUntil - state.tick < W.laborAccessTicks / 2
    ) {
      launchRoamer(state, rules, b, "recruiter", W.recruiterRange);
    }
    if (rule.roamer && !busy?.has("service") && state.tick >= b.nextWalkerTick) {
      if (efficiencyPercent(b, rules) >= 50) {
        launchRoamer(state, rules, b, "service", rule.roamer.range, rule.roamer.service);
      }
    }
    if (rule.production && (carriers.get(b.id) ?? 0) < W.maxCarriers && b.stored >= W.carrierLoad) {
      const path = pathToStorage(state, rules, b, byId);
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
  service?: Walker["service"],
): void {
  const doors = accessTiles(state, rules, b);
  if (doors.length === 0) return;
  const w = newWalker(state, rules, kind, b.id, doors[0]!, doors[1]!);
  w.steps = range;
  if (service) w.service = service;
  state.walkers.push(w);
}

/** Trajet par les chemins vers l'entrepôt le plus proche qui accepte la production. */
export function pathToStorage(
  state: GameState,
  rules: Rules,
  producer: Building,
  byId?: ById,
): number[] | null {
  const resource = getBuildingRule(rules, producer.type).production?.resource;
  if (!resource) return null;
  const targets: number[] = [];
  for (const s of byId ? byId.values() : state.buildings) {
    const storage = getBuildingRule(rules, s.type).storage;
    if (!storage?.resources.includes(resource) || s.onStrike) continue;
    if (efficiencyPercent(s, rules) < 50) continue;
    targets.push(...accessTiles(state, rules, s));
  }
  return findRoadPath(
    state,
    rules,
    accessTiles(state, rules, producer),
    targets,
    rules.walkers.maxCarrierPath,
  );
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
  const [ex, ey] = nearestEdge(state, house);
  const w = newWalker(state, rules, "settler", 0, ex, ey);
  w.target = house.id;
  w.amount = count;
  house.incoming += count;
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
  w.path = nearestEdge(state, house);
  w.amount = count;
  state.walkers.push(w);
}

// --- Déplacement ------------------------------------------------------------------

/** Fait avancer un marcheur d'un tick. Renvoie faux quand il disparaît. */
function moveWalker(state: GameState, rules: Rules, w: Walker, byId: ById): boolean {
  w.progress++;
  if (w.progress < rules.walkers.ticksPerTile) return true;
  w.progress = 0;
  w.px = w.x;
  w.py = w.y;
  w.x = w.nx;
  w.y = w.ny;

  switch (w.kind) {
    case "carrier":
      return stepCarrier(state, rules, w, byId);
    case "service":
    case "recruiter":
      return stepRoamer(state, rules, w, byId);
    case "settler":
      return stepSettler(state, rules, w, byId);
    case "emigrant":
      return stepTowards(w, w.path[0] ?? 0, w.path[1] ?? 0);
  }
}

function followPath(w: Walker): boolean {
  if (w.path.length < 2) return false;
  w.nx = w.path.shift()!;
  w.ny = w.path.shift()!;
  return true;
}

function stepCarrier(state: GameState, rules: Rules, w: Walker, byId: ById): boolean {
  if (followPath(w)) return true;
  if (!w.returning) {
    // Arrivé à l'entrepôt : la marchandise entre dans le stock.
    if (w.resource) state.city.stock[w.resource] += w.amount;
    w.amount = 0;
    return startReturn(state, rules, w, byId);
  }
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
    home.nextWalkerTick = state.tick + rules.walkers.restTicks;
    return false;
  }

  if (w.steps <= 0) return startReturn(state, rules, w, byId);
  w.steps--;

  const options = roadNeighbours(state, rules, w.x, w.y);
  const forward: number[] = [];
  for (let i = 0; i < options.length; i += 2) {
    if (options[i] !== w.px || options[i + 1] !== w.py) forward.push(options[i]!, options[i + 1]!);
  }
  const choices = forward.length > 0 ? forward : options;
  if (choices.length === 0) return startReturn(state, rules, w, byId);
  const pick = choices.length > 2 ? nextInt(state, choices.length / 2) * 2 : 0;
  w.nx = choices[pick]!;
  w.ny = choices[pick + 1]!;
  return true;
}

function startReturn(state: GameState, rules: Rules, w: Walker, byId: ById): boolean {
  const home = byId.get(w.home);
  if (!home) return false;
  const path = findRoadPath(state, rules, [w.x, w.y], accessTiles(state, rules, home), 200);
  if (!path) return false;
  w.returning = true;
  w.path = path.slice(2);
  return followPath(w) || finishAtHome(state, rules, w, home);
}

function finishAtHome(state: GameState, rules: Rules, w: Walker, home: Building): boolean {
  if (w.kind !== "carrier") home.nextWalkerTick = state.tick + rules.walkers.restTicks;
  return false;
}

/** Effet d'un marcheur sur les bâtiments autour de sa case. */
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
      if (!b || !isHouse(b, rules.houseBuildingId)) continue;
      if (w.kind === "service" && w.service) {
        b.access[w.service] = state.tick + rules.walkers.serviceAccessTicks;
      } else if (w.kind === "recruiter" && b.residents > 0) {
        home.laborUntil = state.tick + rules.walkers.laborAccessTicks;
      }
    }
  }
}

function stepSettler(state: GameState, rules: Rules, w: Walker, byId: ById): boolean {
  const house = byId.get(w.target);
  if (!house) return false;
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
