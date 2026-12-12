/**
 * Sanctuaires et dieux sur la carte (d'après Zeus).
 *
 * - Un sanctuaire se bâtit par étapes : son acheteur apporte bois et pierre de
 *   l'entrepôt, ses ouvriers les incorporent chaque jour.
 * - Achevé, le dieu vient vivre dans la cité : de temps en temps il sort se
 *   promener dans les rues, et son aura agit sur les bâtiments proches (Odin
 *   laisse de l'or, Thor écarte le feu et chasse Loki, Freyja guérit).
 * - Le joueur peut demander l'aide du dieu, puis doit attendre.
 * - Loki, dieu hostile, surgit au bord de la carte et ravage la cité jusqu'à
 *   ce qu'il soit repu ou chassé (Thor, aide divine).
 */

import { chancePerMille, nextInt } from "../rng";
import { getBuildingRule, isRoadType } from "../rules";
import type { GodRule, Resource, Rules } from "../rules";
import { completedSanctuary, isHouse, sanctuaryRemaining } from "../state";
import type { Avatar, Building, GameState } from "../state";
import { removeBuilding } from "../commands";
import type { GameDate } from "../time";
import { accessTiles, roadNeighbours } from "../world/roads";
import { refreshRoadAccess } from "./access";
import type { DayContext } from "./context";
import { efficiencyPercent } from "./labour";
import { clamp, nearestTarget } from "./monsters";
import { applyEffect } from "./religion";

/** Chaque jour : les ouvriers des sanctuaires incorporent les matériaux livrés. */
export function buildSanctuaries(state: GameState, rules: Rules, ctx: DayContext): void {
  for (const b of state.buildings) {
    const sanctuary = getBuildingRule(rules, b.type).sanctuary;
    if (!sanctuary || b.onStrike || sanctuaryRemaining(b, rules) === 0) continue;
    let budget = Math.floor((sanctuary.buildPerDay * efficiencyPercent(b, rules)) / 100);
    for (const [r, total] of Object.entries(sanctuary.materials) as Array<[Resource, number]>) {
      if (budget <= 0) break;
      const used = Math.min(budget, b.goods[r] ?? 0, total - (b.built[r] ?? 0));
      if (used <= 0) continue;
      b.goods[r] = (b.goods[r] ?? 0) - used;
      b.built[r] = (b.built[r] ?? 0) + used;
      budget -= used;
    }
    if (sanctuaryRemaining(b, rules) === 0) {
      ctx.events.push({ type: "sanctuaryCompleted", god: sanctuary.god });
      // Le dieu arrive aussitôt pour sa première promenade.
      state.nextVisit[sanctuary.god] = state.tick;
    }
  }
}

/** Part déjà bâtie d'un sanctuaire, en %. */
export function sanctuaryPercent(b: Building, rules: Rules): number {
  const sanctuary = getBuildingRule(rules, b.type).sanctuary;
  if (!sanctuary) return 100;
  const total = Object.values(sanctuary.materials).reduce((s, n) => s + (n ?? 0), 0);
  if (total === 0) return 100;
  return Math.floor(((total - sanctuaryRemaining(b, rules)) * 100) / total);
}

/** Chaque jour : départ des promenades, effets des auras, aides demandées. */
export function divineDay(state: GameState, rules: Rules, ctx: DayContext): void {
  for (const god of rules.gods) {
    const visit = god.visit;
    if (!visit) continue;
    const home = completedSanctuary(state, rules, god.id);
    const walking = state.avatars.find((a) => a.god === god.id && !a.hostile);
    if (!home) {
      if (walking) state.avatars = state.avatars.filter((a) => a !== walking);
      continue;
    }
    if (walking) {
      applyAura(state, rules, god, walking, ctx);
      continue;
    }
    if (state.tick < (state.nextVisit[god.id] ?? 0)) continue;
    const doors = accessTiles(state, rules, home);
    if (doors.length < 2) continue;
    const at = nextInt(state, doors.length / 2) * 2;
    const x = doors[at]!;
    const y = doors[at + 1]!;
    state.avatars.push({
      id: state.nextAvatarId++,
      god: god.id,
      hostile: false,
      x,
      y,
      px: x,
      py: y,
      until: state.tick + visit.days * rules.time.ticksPerDay,
      progress: 0,
      destroyed: 0,
    });
    state.nextVisit[god.id] = state.tick + visit.everyDays * rules.time.ticksPerDay;
    ctx.events.push({ type: "godVisit", god: god.id });
  }
}

/** Aides demandées par le joueur (file remplie par la commande `requestHelp`). */
export function applyPendingHelp(state: GameState, rules: Rules, ctx: DayContext): void {
  const pending = state.pendingHelp;
  if (pending.length === 0) return;
  state.pendingHelp = [];
  for (const id of pending) {
    const god = rules.gods.find((g) => g.id === id);
    if (!god?.help) continue;
    const amount = applyEffect(state, rules, god.help.effect, ctx);
    ctx.events.push({ type: "godHelp", god: god.id, effect: god.help.effect.kind, amount });
  }
}

function applyAura(
  state: GameState,
  rules: Rules,
  god: GodRule,
  avatar: Avatar,
  ctx: DayContext,
): void {
  const visit = god.visit;
  if (!visit) return;
  const near = (b: Building): boolean =>
    Math.max(
      Math.abs(clamp(avatar.x, b.x, b.x + b.size - 1) - avatar.x),
      Math.abs(clamp(avatar.y, b.y, b.y + b.size - 1) - avatar.y),
    ) <= visit.radius;
  for (const b of state.buildings) {
    if (isRoadType(rules, b.type) || !near(b)) continue;
    switch (visit.aura.kind) {
      case "gold":
        if (isHouse(b, rules) && b.residents > 0) state.city.treasury += visit.aura.perBuilding;
        break;
      case "fireSafety":
        b.risk = 0;
        break;
      case "heal":
        b.sick = 0;
        break;
    }
  }
  if (visit.chasesLoki) {
    const loki = state.avatars.filter(
      (a) =>
        a.hostile &&
        Math.max(Math.abs(a.x - avatar.x), Math.abs(a.y - avatar.y)) <= visit.radius * 2,
    );
    if (loki.length > 0) {
      state.avatars = state.avatars.filter((a) => !loki.includes(a));
      for (let i = 0; i < loki.length; i++) ctx.events.push({ type: "lokiBanished", by: "god" });
    }
  }
}

/** Chaque tick : promenades (par les chemins) et assaut de Loki (à travers tout). */
export function moveAvatars(state: GameState, rules: Rules, ctx: DayContext): void {
  if (state.avatars.length > 1) duels(state, ctx);
  const loki = rules.loki;
  const left: Avatar[] = [];
  for (const a of state.avatars) {
    if (a.duelUntil !== undefined) continue;
    if (!a.hostile) {
      if (state.tick >= a.until) {
        left.push(a);
        continue;
      }
      if (state.tick % rules.walkers.ticksPerTile !== 0) continue;
      wander(state, rules, a);
      continue;
    }
    if (!loki) continue;
    const target = nearestTarget(state, rules, a);
    if (!target) continue;
    const tx = clamp(a.x, target.x, target.x + target.size - 1);
    const ty = clamp(a.y, target.y, target.y + target.size - 1);
    if (Math.abs(tx - a.x) <= 1 && Math.abs(ty - a.y) <= 1) {
      a.progress++;
      if (a.progress < loki.ticksToDestroy) continue;
      a.progress = 0;
      a.destroyed++;
      removeBuilding(state, target);
      refreshRoadAccess(state, rules);
      ctx.events.push({ type: "lokiDestroyed", buildingType: target.type });
      if (a.destroyed >= loki.maxDestroyed) {
        left.push(a);
        ctx.events.push({ type: "lokiLeft" });
      }
      continue;
    }
    if (state.tick % loki.moveEveryTicks !== 0) continue;
    a.progress = 0;
    a.x += Math.sign(tx - a.x);
    a.y += Math.sign(ty - a.y);
  }
  if (left.length > 0) state.avatars = state.avatars.filter((a) => !left.includes(a));
}

function wander(state: GameState, rules: Rules, a: Avatar): void {
  const options = roadNeighbours(state, rules, a.x, a.y);
  const forward: number[] = [];
  for (let i = 0; i < options.length; i += 2) {
    if (options[i] !== a.px || options[i + 1] !== a.py) forward.push(options[i]!, options[i + 1]!);
  }
  const choices = forward.length > 0 ? forward : options;
  if (choices.length === 0) return;
  const pick = choices.length > 2 ? nextInt(state, choices.length / 2) * 2 : 0;
  a.px = a.x;
  a.py = a.y;
  a.x = choices[pick]!;
  a.y = choices[pick + 1]!;
}

/** Un dieu en colère (ou Loki) surgit au bord de la carte et ravage la cité. */
export function godAttacks(
  state: GameState,
  rules: Rules,
  god: string,
  ctx: DayContext,
  city?: string,
): void {
  if (!rules.loki || state.avatars.some((a) => a.hostile)) return;
  const along = nextInt(state, state.width);
  const last = state.width - 1;
  const spawns: Array<[number, number]> = [
    [along, 0],
    [last, along],
    [along, last],
    [0, along],
  ];
  const [x, y] = spawns[nextInt(state, spawns.length)] ?? [0, 0];
  state.avatars.push({
    id: state.nextAvatarId++,
    god,
    hostile: true,
    x,
    y,
    px: x,
    py: y,
    until: 0,
    progress: 0,
    destroyed: 0,
  });
  ctx.events.push(
    god === "loki"
      ? { type: "lokiAppeared" }
      : { type: "godAttacks", god, ...(city ? { city } : {}) },
  );
}

/** Durée d'un duel entre dieux (ticks). */
export const DUEL_TICKS = 40;

/**
 * Combats de dieux (Zeus) : un dieu ami en promenade qui croise un dieu hostile
 * l'affronte. Plus la cité l'honore, plus il a de chances de vaincre ; vaincu, le
 * dieu hostile quitte la cité, sinon c'est le dieu ami qui rentre chez lui.
 */
function duels(state: GameState, ctx: DayContext): void {
  const byId = new Map(state.avatars.map((a) => [a.id, a]));
  const gone = new Set<number>();
  for (const a of state.avatars) {
    if (a.hostile || a.duelUntil !== undefined) continue;
    const foe = state.avatars.find(
      (h) =>
        h.hostile &&
        h.duelUntil === undefined &&
        Math.max(Math.abs(h.x - a.x), Math.abs(h.y - a.y)) <= 2,
    );
    if (!foe) continue;
    a.duelWith = foe.id;
    foe.duelWith = a.id;
    a.duelUntil = foe.duelUntil = state.tick + DUEL_TICKS;
  }
  for (const a of state.avatars) {
    if (a.hostile || a.duelUntil === undefined || state.tick < a.duelUntil) continue;
    const foe = byId.get(a.duelWith ?? -1);
    delete a.duelWith;
    delete a.duelUntil;
    if (!foe) continue;
    const favor = state.gods[a.god] ?? 0;
    const won = nextInt(state, 100) < 40 + Math.floor(favor / 2);
    ctx.events.push({ type: "godDuel", god: a.god, foe: foe.god, won });
    if (won) gone.add(foe.id);
    else {
      gone.add(a.id);
      delete foe.duelWith;
      delete foe.duelUntil;
    }
  }
  if (gone.size > 0) state.avatars = state.avatars.filter((a) => !gone.has(a.id));
}

/** Chaque mois : Loki peut surgir au bord de la carte. */
export function maybeSpawnLoki(
  state: GameState,
  rules: Rules,
  date: GameDate,
  ctx: DayContext,
): void {
  const loki = rules.loki;
  if (!loki || date.year < (state.scenario.threats.loki ?? loki.firstYear)) return;
  if (state.city.population < loki.minPopulation) return;
  if (state.avatars.some((a) => a.hostile)) return;
  if (!chancePerMille(state, loki.attackPerMille)) return;
  godAttacks(state, rules, "loki", ctx);
}
