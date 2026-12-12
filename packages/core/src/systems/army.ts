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
import { getBuildingRule, getDifficulty, scaled } from "../rules";
import type { Rules } from "../rules";
import type { Building, GameState } from "../state";
import { removeBuilding } from "../commands";
import type { GameDate } from "../time";
import { refreshRoadAccess } from "./access";
import type { DayContext } from "./context";
import { efficiencyPercent } from "./labour";
import { takeStock } from "./stock";
import { changeRelation, raidingCity } from "./diplomacy";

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
  if (state.tick < inv.arrives) return;
  state.invasion = null;
  const defense = cityDefense(state, rules);
  if (defense >= inv.strength) {
    const lost = Math.min(
      state.huscarls,
      Math.ceil((state.huscarls * inv.strength) / Math.max(1, defense) / 3),
    );
    state.huscarls -= lost;
    state.invasionsRepelled++;
    const rival = raidingCity(state, rules);
    if (rival) changeRelation(state, rival, -(rules.world.diplomacy?.repelledLoss ?? 0));
    ctx.events.push({
      type: "invasionRepelled",
      strength: inv.strength,
      defense,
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
    const targets = state.buildings.filter((b) => {
      const rule = getBuildingRule(rules, b.type);
      return b.type !== "road" && !rule.sanctuary;
    });
    if (targets.length === 0) break;
    removeBuilding(state, targets[nextInt(state, targets.length)]!);
    burned++;
  }
  if (burned > 0) refreshRoadAccess(state, rules);
  ctx.events.push({ type: "invasionLost", strength: inv.strength, defense, gold, burned });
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
