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
import type { Resource, Rules } from "../rules";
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
/** Prix actuel d'une offre : le cours de base, déplacé par l'offre et la demande. */
export function tradePrice(
  state: GameState,
  city: string,
  resource: Resource,
  base: number,
): number {
  const shift = state.world.prices?.[`${city}:${resource}`] ?? 0;
  return Math.max(1, Math.round((base * (100 + shift)) / 100));
}

/** Nombre de 0 à 4 tiré d'un hachage de la clé et du tick (déterministe). */
function drift(key: string, tick: number): number {
  let h = tick | 0;
  for (let i = 0; i < key.length; i++) h = (Math.imul(h, 31) + key.charCodeAt(i)) | 0;
  h ^= h >>> 15;
  return Math.abs(h) % 5;
}

/** Écart de prix maximal (%). */
const MAX_SHIFT = 40;

/**
 * Chaque mois : les cours bougent. Vendre beaucoup fait baisser le prix chez
 * l'acheteur, acheter beaucoup le fait monter ; le reste dérive au hasard et
 * revient doucement vers le cours de base.
 */
function movePrices(state: GameState, rules: Rules, sold: Record<string, number>): void {
  const prices = (state.world.prices ??= {});
  for (const c of rules.world.cities) {
    for (const side of ["buys", "sells"] as const) {
      for (const r of Object.keys(c[side]) as Resource[]) {
        const key = `${c.id}:${r}`;
        let shift = prices[key] ?? 0;
        shift += shift > 0 ? -1 : shift < 0 ? 1 : 0;
        // Dérive pseudo-aléatoire sans toucher au générateur de la partie.
        shift += drift(key, state.tick) - 2;
        const moved = sold[key] ?? 0;
        shift += side === "buys" ? -Math.floor(moved / 40) : Math.floor(moved / 40);
        prices[key] = Math.max(-MAX_SHIFT, Math.min(MAX_SHIFT, shift));
      }
    }
  }
}

export function worldTrade(state: GameState, rules: Rules, date: GameDate): number {
  const world = state.world;
  if (date.month === 0) world.traded = {};
  // Comptoir du port (mer) et comptoir des caravanes (terre).
  let sea = 0;
  let land = 0;
  for (const b of state.buildings) {
    const trade = getBuildingRule(rules, b.type).trade;
    if (!trade || b.onStrike || !b.hasRoad) continue;
    const units = Math.floor((trade.unitsPerMonth * efficiencyPercent(b, rules)) / 100);
    if (trade.land) land += units;
    else sea += units;
  }
  const moved: Record<string, number> = {};
  const partners = rules.world.cities.filter((c) => world.routes.includes(c.id));
  let net = 0;
  for (const resource of RESOURCES) {
    const order = world.orders[resource];
    if (!order || sea + land <= 0) continue;
    const side = order.mode === "sell" ? "buys" : "sells";
    const offers = partners
      .map((c) => ({ city: c.id, byLand: c.land === true, offer: c[side][resource] }))
      .filter(
        (o): o is { city: string; byLand: boolean; offer: { price: number; perYear: number } } =>
          !!o.offer,
      )
      .map((o) => ({ ...o, price: tradePrice(state, o.city, resource, o.offer.price) }))
      // Le pourcentage de difficulté ne change pas l'ordre des prix.
      .sort((a, b) => (order.mode === "sell" ? b.price - a.price : a.price - b.price));
    for (const { city, byLand, offer, price } of offers) {
      const key = `${city}:${resource}`;
      // Une cité de la route peut aussi être servie par le port ; une cité d'outre-mer, non.
      const capacity = byLand ? land + sea : sea;
      const left = Math.max(0, offer.perYear - (world.traded[key] ?? 0));
      let units: number;
      if (order.mode === "sell") {
        units = Math.min(capacity, left, Math.max(0, state.city.stock[resource] - order.keep));
        if (units <= 0) continue;
        takeStock(state, rules, resource, units);
        net += units * salePrice(rules, state.city.difficulty, price);
      } else {
        const want = Math.max(0, order.keep - state.city.stock[resource]);
        const affordable = Math.floor(Math.max(0, state.city.treasury + net) / price);
        units = Math.min(capacity, left, want, affordable);
        if (units <= 0) continue;
        units -= addStock(state, rules, resource, units);
        if (units <= 0) continue;
        net -= units * price;
      }
      world.traded[key] = (world.traded[key] ?? 0) + units;
      moved[key] = (moved[key] ?? 0) + units;
      // On use d'abord les caravanes pour les cités de la route, puis le port.
      const fromLand = byLand ? Math.min(land, units) : 0;
      land -= fromLand;
      sea -= units - fromLand;
    }
  }
  movePrices(state, rules, moved);
  // Un marchand par mois de commerce, pour le voir passer sur la route d'entrée.
  if (Object.keys(world.orders).length > 0 && partners.length > 0) {
    const post = state.buildings.find((b) => getBuildingRule(rules, b.type).trade && b.hasRoad);
    if (post) sendTrader(state, rules, post);
  }
  return net;
}
