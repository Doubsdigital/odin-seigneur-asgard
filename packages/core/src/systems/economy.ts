/**
 * Économie mensuelle : impôts encaissés, salaires versés, alertes.
 *
 * Trésor négatif → salaires impayés → moral en chute (voir mood.ts).
 * Les comptoirs commercent avec les cités du monde (routes ouvertes, ordres par ressource).
 */

import {
  RESOURCES,
  getBuildingRule,
  getDifficulty,
  getHousingLevel,
  getTaxSetting,
  getWageSetting,
  salePrice,
} from "../rules";
import type { Rules } from "../rules";
import { isEliteHouse, isHouse } from "../state";
import type { GameState } from "../state";
import type { GameDate } from "../time";
import type { DayContext } from "./context";
import { efficiencyPercent } from "./labour";
import { addStock, takeStock } from "./stock";
import { sendTrader } from "./walkers";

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
  const trade = worldTrade(state, rules, date);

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

/**
 * Commerce avec les cités du monde, via les comptoirs (capacité mensuelle).
 * Pour chaque ressource à ordre : vente du surplus au-delà de `keep` aux cités
 * qui l'achètent (meilleur prix d'abord), ou achat jusqu'à `keep` auprès de
 * celles qui la vendent (moins cher d'abord). Chaque cité limite ses
 * quantités par an. Renvoie le solde (ventes − achats).
 */
export function worldTrade(state: GameState, rules: Rules, date: GameDate): number {
  const world = state.world;
  if (date.month === 0) world.traded = {};
  let capacity = 0;
  for (const b of state.buildings) {
    const trade = getBuildingRule(rules, b.type).trade;
    if (!trade || b.onStrike || !b.hasRoad) continue;
    capacity += Math.floor((trade.unitsPerMonth * efficiencyPercent(b, rules)) / 100);
  }
  const partners = rules.world.cities.filter((c) => world.routes.includes(c.id));
  let net = 0;
  for (const resource of RESOURCES) {
    const order = world.orders[resource];
    if (!order || capacity <= 0) continue;
    const side = order.mode === "sell" ? "buys" : "sells";
    const offers = partners
      .map((c) => ({ city: c.id, offer: c[side][resource] }))
      .filter((o): o is { city: string; offer: { price: number; perYear: number } } => !!o.offer)
      .sort((a, b) =>
        // Le pourcentage de difficulté ne change pas l'ordre des prix.
        order.mode === "sell" ? b.offer.price - a.offer.price : a.offer.price - b.offer.price,
      );
    for (const { city, offer } of offers) {
      const key = `${city}:${resource}`;
      const left = Math.max(0, offer.perYear - (world.traded[key] ?? 0));
      let units: number;
      if (order.mode === "sell") {
        units = Math.min(capacity, left, Math.max(0, state.city.stock[resource] - order.keep));
        if (units <= 0) continue;
        takeStock(state, rules, resource, units);
        net += units * salePrice(rules, state.city.difficulty, offer.price);
      } else {
        const want = Math.max(0, order.keep - state.city.stock[resource]);
        const affordable = Math.floor(Math.max(0, state.city.treasury + net) / offer.price);
        units = Math.min(capacity, left, want, affordable);
        if (units <= 0) continue;
        units -= addStock(state, rules, resource, units);
        if (units <= 0) continue;
        net -= units * offer.price;
      }
      world.traded[key] = (world.traded[key] ?? 0) + units;
      capacity -= units;
    }
  }
  // Un marchand par mois de commerce, pour le voir passer sur la route d'entrée.
  if (Object.keys(world.orders).length > 0 && partners.length > 0) {
    const post = state.buildings.find((b) => getBuildingRule(rules, b.type).trade && b.hasRoad);
    if (post) sendTrader(state, rules, post);
  }
  return net;
}
