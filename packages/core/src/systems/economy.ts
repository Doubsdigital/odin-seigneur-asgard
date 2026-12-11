/**
 * Économie mensuelle : impôts encaissés, salaires versés, alertes.
 *
 * Trésor négatif → salaires impayés → moral en chute (voir mood.ts).
 * Les comptoirs vendent aux marchands de passage le surplus au-delà de la réserve.
 */

import {
  RESOURCES,
  getBuildingRule,
  getDifficulty,
  getHousingLevel,
  getTaxSetting,
  getWageSetting,
} from "../rules";
import type { Rules } from "../rules";
import { isEliteHouse, isHouse } from "../state";
import type { GameState } from "../state";
import type { GameDate } from "../time";
import type { DayContext } from "./context";
import { efficiencyPercent } from "./labour";
import { takeStock } from "./stock";

export function runMonthlyEconomy(
  state: GameState,
  rules: Rules,
  ctx: DayContext,
  date: GameDate,
): void {
  const city = state.city;
  const percent = getTaxSetting(rules, city.taxSetting).percent;
  const difficulty = getDifficulty(rules, city.difficulty);

  let taxes = 0;
  const monthTicks = rules.time.ticksPerDay * rules.time.daysPerMonth;
  for (const house of state.buildings) {
    if (!isHouse(house, rules)) continue;
    // Pas de percepteur passé ce mois-ci : la maison ne paie rien.
    if (rules.economy.taxNeedsCollector && (house.access.tax ?? -1) <= state.tick - monthTicks)
      continue;
    const perResident = getHousingLevel(rules, house.level).taxPerResident;
    // Difficulté (Zeus) : notables plus ou moins imposés, certains niveaux à demi-tarif.
    let levelPercent = 100;
    if (isEliteHouse(house, rules)) levelPercent = difficulty.eliteTaxPercent;
    else if (difficulty.halfTaxLevels.includes(house.level)) levelPercent = 50;
    taxes += Math.floor((house.residents * perResident * percent * levelPercent) / 10000);
  }
  const wagePercent = getWageSetting(rules, city.wageSetting).percent;
  const wages = Math.round(
    (city.employed * rules.economy.wagePerWorkerPerMonth * wagePercent) / 100,
  );
  const trade = sellSurplus(state, rules);

  city.treasury += taxes + trade - wages;
  city.lastMonth = { taxes, wages, trade, balance: taxes + trade - wages };
  ctx.events.push({ type: "newMonth", year: date.year, month: date.month, taxes, wages, trade });

  if (city.jobs > 0) {
    const missing = city.jobs - city.employed;
    if (missing * 100 >= city.jobs * 20) ctx.events.push({ type: "labourShortage", missing });
  }
  if (city.workforce > 0) {
    const percentUnemployed = Math.floor((city.unemployed * 100) / city.workforce);
    if (percentUnemployed >= 20)
      ctx.events.push({ type: "highUnemployment", percent: percentUnemployed });
  }
  if (city.treasury < rules.economy.bankruptcyThreshold) {
    ctx.events.push({ type: "bankrupt", treasury: city.treasury });
  }
}

/** Vend le surplus de ressources via les comptoirs actifs ; renvoie le revenu. */
function sellSurplus(state: GameState, rules: Rules): number {
  let capacity = 0;
  for (const b of state.buildings) {
    const trade = getBuildingRule(rules, b.type).trade;
    if (!trade || b.onStrike || !b.hasRoad) continue;
    capacity += Math.floor((trade.unitsPerMonth * efficiencyPercent(b, rules)) / 100);
  }
  let income = 0;
  for (const resource of RESOURCES) {
    const price = rules.trade.prices[resource] ?? 0;
    if (price <= 0 || capacity <= 0) continue;
    const sold = Math.min(capacity, Math.max(0, state.city.stock[resource] - rules.trade.reserve));
    takeStock(state, rules, resource, sold);
    capacity -= sold;
    income += sold * price;
  }
  return income;
}
