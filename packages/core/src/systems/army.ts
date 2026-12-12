/**
 * Armée et invasions (d'après les armées rivales de Zeus).
 *
 * - La halle des guerriers forme des huscarls avec les armes du stock ; ils
 *   touchent une solde chaque mois.
 * - Le chantier naval construit des drakkars avec du bois.
 * - Des pillards s'annoncent par la mer, avec un préavis : on peut acheter leur
 *   départ (tribut) ou les attendre. Au débarquement, leur force est comparée à
 *   celle de la cité (huscarls + drakkars + postes de garde et halles). Victoire :
 *   quelques huscarls tombent. Défaite : trésor pillé, bâtiments incendiés.
 * - Force et tribut grandissent avec les années (√) et la difficulté.
 */

import { chancePerMille, nextInt } from "../rng";
import { getBuildingRule, getDifficulty, scaled, isRoadType } from "../rules";
import type { Rules } from "../rules";
import { TERRAIN, terrainAt } from "../state";
import type { Building, Fighter, GameState } from "../state";
import { removeBuilding } from "../commands";
import type { GameDate } from "../time";
import { refreshRoadAccess } from "./access";
import type { DayContext } from "./context";
import { efficiencyPercent } from "./labour";
import { takeStock } from "./stock";
import { changeRelation, raidingCity } from "./diplomacy";
import { squadAt } from "./squad";

function working(b: Building, rules: Rules): boolean {
  return b.hasRoad && !b.onStrike && efficiencyPercent(b, rules) > 0;
}

/** Guerriers envoyés par les cités alliées. */
export function alliedDefense(state: GameState, rules: Rules): number {
  return state.world.allies.length * (rules.world.diplomacy?.allyDefense ?? 0);
}

/** Force de la cité face aux pillards. */
export function cityDefense(state: GameState, rules: Rules): number {
  const army = rules.army;
  let power = army ? state.huscarls * army.huscarlPower + state.drakkars * army.drakkarPower : 0;
  power += alliedDefense(state, rules);
  for (const b of state.buildings) {
    const defense = getBuildingRule(rules, b.type).defense;
    if (defense && working(b, rules)) {
      power += Math.floor((defense.power * efficiencyPercent(b, rules)) / 100);
    }
  }
  return power;
}

/** Chaque jour : formation des huscarls, construction des drakkars, débarquement. */
export function armyDay(state: GameState, rules: Rules, ctx: DayContext): void {
  const army = rules.army;
  if (army) {
    const halls = state.buildings.filter((b) => b.type === army.hall && working(b, rules));
    if (state.huscarls < halls.length * army.huscarlsPerHall) {
      state.trainingProgress = Math.min(army.trainDays, state.trainingProgress + halls.length);
      if (
        state.trainingProgress >= army.trainDays &&
        state.city.stock.weapons >= army.weaponsPerHuscarl
      ) {
        takeStock(state, rules, "weapons", army.weaponsPerHuscarl);
        state.trainingProgress = 0;
        state.huscarls++;
        ctx.events.push({ type: "huscarlTrained", total: state.huscarls });
      }
    }
    const yards = state.buildings.filter((b) => b.type === army.shipyard && working(b, rules));
    if (state.drakkars < yards.length * army.drakkarsPerYard) {
      state.drakkarProgress = Math.min(army.drakkarDays, state.drakkarProgress + yards.length);
      if (state.drakkarProgress >= army.drakkarDays && state.city.stock.wood >= army.drakkarWood) {
        takeStock(state, rules, "wood", army.drakkarWood);
        state.drakkarProgress = 0;
        state.drakkars++;
        ctx.events.push({ type: "drakkarBuilt", total: state.drakkars });
      }
    }
  }

  const inv = state.invasion;
  if (!inv) return;
  if (state.pendingTribute) {
    state.pendingTribute = false;
    state.invasion = null;
    const rival = raidingCity(state, rules);
    if (rival) changeRelation(state, rival, rules.world.diplomacy?.tributeGain ?? 0);
    ctx.events.push({ type: "tributePaid", gold: inv.tribute });
    return;
  }
  if (state.tick < inv.arrives || (state.battle && state.battle.end === undefined)) return;
  state.invasion = null;
  startBattle(state, rules, inv);
}

/** Combattants : un par tranche de 15 de puissance (3 à 30 pillards, 0 à 30 défenseurs). */
const POWER_PER_FIGHTER = 15;
const MAX_FIGHTERS = 30;
/** Un échange de coups tous les 2 ticks ; au plus 60 échanges (3 jours). */
const ROUND_TICKS = 2;
const MAX_ROUNDS = 60;
const FIGHTER_HP = 100;

function startBattle(
  state: GameState,
  rules: Rules,
  inv: { strength: number; tribute: number },
): void {
  const defense = cityDefense(state, rules);
  const site = landingSite(state, rules);
  const fighters: Fighter[] = [];
  const add = (side: 0 | 1, power: number, min: number): void => {
    const n = Math.max(min, Math.min(MAX_FIGHTERS, Math.ceil(power / POWER_PER_FIGHTER)));
    // Toute la puissance du camp est répartie entre ses combattants.
    const attack = n > 0 ? Math.max(1, Math.round((power * 2) / (3 * n))) : 0;
    for (let i = 0; i < n; i++) fighters.push({ side, slot: i, hp: FIGHTER_HP, attack, hitAt: -1 });
  };
  // Huscarls partis loin avec la troupe : ils arriveront en renfort.
  const away = !squadAt(state, site.x, site.y);
  const huscarlPower = away ? state.huscarls * (rules.army?.huscarlPower ?? 0) : 0;
  add(0, inv.strength, 3);
  add(1, defense - huscarlPower, 0);
  state.battle = {
    ...site,
    fighters,
    strength: inv.strength,
    tribute: inv.tribute,
    defense,
    start: state.tick,
    rounds: 0,
    ...(away && state.huscarls > 0 ? { awaitingSquad: true } : {}),
  };
}

/** Chaque tick : la mêlée continue ; à la fin, la cité repousse les pillards ou est pillée. */
export function fightBattle(state: GameState, rules: Rules, ctx: DayContext): void {
  const b = state.battle;
  if (!b || b.end !== undefined) return;
  if ((state.tick - b.start) % ROUND_TICKS !== 0) return;
  b.rounds++;
  const alive = (side: 0 | 1): Fighter[] => b.fighters.filter((f) => f.side === side && f.hp > 0);
  // Ordre fixe (pillards puis défenseurs, par rang) : déterministe.
  for (const f of b.fighters) {
    if (f.hp <= 0) continue;
    const foes = alive(f.side === 0 ? 1 : 0);
    if (foes.length === 0) break;
    const target = foes[nextInt(state, foes.length)]!;
    target.hp -= Math.max(1, Math.floor((f.attack * (50 + nextInt(state, 101))) / 100));
    target.hitAt = state.tick;
  }
  const raiders = alive(0);
  const defenders = alive(1);
  // On se bat tant que les deux camps tiennent (ou que la troupe accourt encore).
  if (raiders.length > 0 && (defenders.length > 0 || b.awaitingSquad) && b.rounds < MAX_ROUNDS)
    return;
  // Fin : un camp est tombé (ou, à bout de temps, celui qui garde le plus de vie gagne).
  const hp = (list: Fighter[]): number => list.reduce((s, f) => s + f.hp, 0);
  const won = raiders.length === 0 || (defenders.length > 0 && hp(defenders) >= hp(raiders));
  b.won = won;
  b.end = state.tick;
  const total = b.fighters.filter((f) => f.side === 1).length;
  const fallen = total - defenders.length;
  if (won) {
    const lost =
      total > 0 ? Math.min(state.huscarls, Math.round((state.huscarls * fallen) / total)) : 0;
    state.huscarls -= lost;
    state.invasionsRepelled++;
    const rival = raidingCity(state, rules);
    if (rival) changeRelation(state, rival, -(rules.world.diplomacy?.repelledLoss ?? 0));
    ctx.events.push({
      type: "invasionRepelled",
      strength: b.strength,
      defense: b.defense,
      lost,
      allies: state.world.allies.length,
    });
    return;
  }
  const s = rules.invasions;
  const gold = Math.max(0, Math.floor((state.city.treasury * (s?.plunderPercent ?? 0)) / 100));
  state.city.treasury -= gold;
  state.huscarls = Math.floor(state.huscarls / 2);
  let burned = 0;
  for (let i = 0; i < (s?.buildingsBurned ?? 0); i++) {
    const targets = state.buildings.filter((x) => {
      const rule = getBuildingRule(rules, x.type);
      return x.type !== "road" && !rule.sanctuary;
    });
    if (targets.length === 0) break;
    removeBuilding(state, targets[nextInt(state, targets.length)]!);
    burned++;
  }
  if (burned > 0) refreshRoadAccess(state, rules);
  ctx.events.push({ type: "invasionLost", strength: b.strength, defense: b.defense, gold, burned });
}

/** Chaque mois : solde des huscarls, annonce éventuelle d'une flotte de pillards. */
export function armyMonth(state: GameState, rules: Rules, date: GameDate, ctx: DayContext): void {
  const army = rules.army;
  if (army) state.city.treasury -= state.huscarls * army.upkeepPerMonth;

  const s = rules.invasions;
  if (!s || state.invasion || date.year < (state.scenario.threats.invasions ?? s.firstYear)) return;
  if (state.city.population < s.minPopulation) return;
  // Jomsborg apaisée : plus de raids.
  const rival = raidingCity(state, rules);
  if (rival === undefined || !chancePerMille(state, s.perMille)) return;
  const level = getDifficulty(rules, state.city.difficulty);
  const base = Math.floor(s.baseStrength * Math.sqrt(date.year + 1));
  const strength = scaled(base, level.invasionPercent ?? 100);
  const tribute = scaled(strength * s.tributePerStrength, level.tributePercent ?? 100);
  state.invasion = {
    strength,
    arrives: state.tick + s.warningDays * rules.time.ticksPerDay,
    tribute,
  };
  ctx.events.push({
    type: "invasionWarning",
    strength,
    days: s.warningDays,
    tribute,
    ...(rival ? { city: rival } : {}),
  });
}

/**
 * Point de débarquement des pillards : la case de rivage (terre au bord de
 * l'eau) la plus proche du cœur de la cité. Déterministe.
 */
export function landingSite(state: GameState, rules: Rules): { x: number; y: number } {
  let sx = 0;
  let sy = 0;
  let n = 0;
  for (const b of state.buildings) {
    if (isRoadType(rules, b.type)) continue;
    sx += b.x;
    sy += b.y;
    n++;
  }
  const cx = n ? Math.floor(sx / n) : Math.floor(state.width / 2);
  const cy = n ? Math.floor(sy / n) : Math.floor(state.height / 2);
  let best = { x: cx, y: cy };
  let bestDist = Infinity;
  for (let y = 0; y < state.height; y++) {
    for (let x = 0; x < state.width; x++) {
      if (terrainAt(state, x, y) === TERRAIN.Water) continue;
      const shore =
        terrainAt(state, x + 1, y) === TERRAIN.Water ||
        terrainAt(state, x - 1, y) === TERRAIN.Water ||
        terrainAt(state, x, y + 1) === TERRAIN.Water ||
        terrainAt(state, x, y - 1) === TERRAIN.Water;
      if (!shore) continue;
      const d = (x - cx) * (x - cx) + (y - cy) * (y - cy);
      if (d < bestDist) {
        bestDist = d;
        best = { x, y };
      }
    }
  }
  return best;
}
