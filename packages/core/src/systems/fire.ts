/**
 * Incendies (comme dans Zeus) : chaque bâtiment à risque gagne chaque jour un
 * peu de risque d'incendie. Le veilleur de la maison du guet, en passant, le
 * remet à zéro. Sans veilleur, le bâtiment finit par brûler.
 */

import { getBuildingRule, getDifficulty, isWinterMonth, scaled } from "../rules";
import type { Rules } from "../rules";
import { isHouse } from "../state";
import type { Building, GameState } from "../state";
import { removeBuilding } from "../commands";
import { dateFromTick } from "../time";
import type { DayContext } from "./context";

/** Seuil d'alerte (flammes visibles, message) et seuil de l'incendie. */
export const FIRE_WARNING = 75;
export const FIRE_LIMIT = 100;

export function updateFire(state: GameState, rules: Rules, ctx: DayContext): void {
  // L'hiver, on chauffe davantage : le risque monte plus vite.
  const winter = isWinterMonth(rules, dateFromTick(state.tick, rules).month);
  const firePercent = getDifficulty(rules, state.city.difficulty).firePercent;
  for (const b of [...state.buildings]) {
    const base = getBuildingRule(rules, b.type).fireRisk;
    if (!base) continue;
    const rate = scaled(base, firePercent);
    // Une parcelle vide ne brûle pas.
    if (isHouse(b, rules) && b.residents === 0) continue;
    const before = b.risk;
    b.risk = Math.min(FIRE_LIMIT, b.risk + (winter ? Math.ceil(rate * 1.5) : rate));
    if (before < FIRE_WARNING && b.risk >= FIRE_WARNING)
      ctx.events.push({ type: "fireRisk", buildingId: b.id });
    if (b.risk >= FIRE_LIMIT) {
      removeBuilding(state, b);
      leaveRuin(state, rules, b, true);
      ctx.events.push({ type: "fire", buildingType: b.type, x: b.x, y: b.y });
    }
  }
}

/**
 * Effondrement (comme dans Zeus) : les bâtiments s'usent chaque jour. Le
 * veilleur du guet les entretient en passant ; sans lui, ils s'écroulent.
 * Même réglage de difficulté que les incendies.
 */
export function updateCollapse(state: GameState, rules: Rules, ctx: DayContext): void {
  const percent = getDifficulty(rules, state.city.difficulty).firePercent;
  for (const b of [...state.buildings]) {
    const base = getBuildingRule(rules, b.type).collapseRisk;
    if (!base) continue;
    // Même vide, une maison s'abîme.
    const before = b.damage ?? 0;
    b.damage = Math.min(FIRE_LIMIT, before + scaled(base, percent));
    if (before < FIRE_WARNING && b.damage >= FIRE_WARNING)
      ctx.events.push({ type: "collapseRisk", buildingId: b.id });
    if (b.damage >= FIRE_LIMIT) {
      removeBuilding(state, b);
      leaveRuin(state, rules, b, false);
      ctx.events.push({ type: "collapse", buildingType: b.type, x: b.x, y: b.y });
    }
  }
}

/** Durée de vie des ruines : deux mois. */
function leaveRuin(state: GameState, rules: Rules, b: Building, burnt: boolean): void {
  const until = state.tick + rules.time.ticksPerDay * rules.time.daysPerMonth * 2;
  state.ruins = [
    ...(state.ruins ?? []).filter((r) => r.until > state.tick),
    { x: b.x, y: b.y, size: b.size, burnt, until },
  ];
}
