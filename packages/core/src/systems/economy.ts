/**
 * Économie mensuelle : impôts encaissés, salaires versés, alertes.
 *
 * Trésor négatif → salaires impayés → moral en chute (voir mood.ts).
 */

import { getHousingLevel, getTaxSetting } from "../rules";
import type { Rules } from "../rules";
import { isHouse } from "../state";
import type { GameState } from "../state";
import type { GameDate } from "../time";
import type { DayContext } from "./context";

export function runMonthlyEconomy(
  state: GameState,
  rules: Rules,
  ctx: DayContext,
  date: GameDate,
): void {
  const city = state.city;
  const percent = getTaxSetting(rules, city.taxSetting).percent;

  let taxes = 0;
  for (const house of state.buildings) {
    if (!isHouse(house, rules.houseBuildingId)) continue;
    const perResident = getHousingLevel(rules, house.level).taxPerResident;
    taxes += Math.floor((house.residents * perResident * percent) / 100);
  }
  const wages = city.employed * rules.economy.wagePerWorkerPerMonth;

  city.treasury += taxes - wages;
  city.lastMonth = { taxes, wages, balance: taxes - wages };
  ctx.events.push({ type: "newMonth", year: date.year, month: date.month, taxes, wages });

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
