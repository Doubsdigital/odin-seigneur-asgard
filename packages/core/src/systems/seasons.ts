/**
 * Saisons : l'hiver nordique.
 *
 * - Les fermes s'arrêtent, la pêche ralentit (voir production.ts).
 * - Chaque maison brûle du bois de chauffage. Sans bois : froid → maladies et
 *   moral en baisse. Hors hiver, toutes les maisons sont « au chaud ».
 */

import { isWinterMonth } from "../rules";
import type { Rules } from "../rules";
import { isHouse } from "../state";
import type { GameState } from "../state";
import type { GameDate } from "../time";
import type { DayContext } from "./context";
import { takeStock } from "./stock";

export function announceSeason(rules: Rules, date: GameDate, ctx: DayContext): void {
  if (date.day !== 0 || date.totalDays === 0) return;
  const previous = (date.month + rules.time.monthsPerYear - 1) % rules.time.monthsPerYear;
  const now = isWinterMonth(rules, date.month);
  const before = isWinterMonth(rules, previous);
  if (now && !before) ctx.events.push({ type: "winterStarted" });
  if (!now && before) ctx.events.push({ type: "winterEnded" });
}

export function heatHouses(state: GameState, rules: Rules, winter: boolean, ctx: DayContext): void {
  const wasCold = state.city.cold;
  let cold = false;
  for (const house of state.buildings) {
    if (!isHouse(house, rules.houseBuildingId)) continue;
    if (!winter || house.residents === 0) {
      house.needsMet.push("heat");
      continue;
    }
    const need = Math.ceil(house.residents / rules.seasons.firewoodResidentsPerUnit);
    if (state.city.stock.wood >= need) {
      takeStock(state, rules, "wood", need);
      house.needsMet.push("heat");
    } else {
      cold = true;
    }
  }
  state.city.cold = cold;
  if (cold && !wasCold) ctx.events.push({ type: "cold" });
}
