/**
 * Main-d'œuvre : population active, emplois, chômage, pénurie d'ouvriers.
 *
 * - Trop peu d'ouvriers → les bâtiments tournent au ralenti (services coupés).
 * - Trop peu d'emplois → chômage → baisse du moral (voir mood.ts).
 * Les bâtiments en grève ne prennent pas d'ouvriers (et ne versent pas de salaires).
 */

import { getBuildingRule } from "../rules";
import type { Rules } from "../rules";
import type { Building, GameState } from "../state";

export function workplaceIsActive(b: Building, rules: Rules): boolean {
  const rule = getBuildingRule(rules, b.type);
  return rule.employees > 0 && (b.hasRoad || !rule.needsRoad) && !b.onStrike;
}

/** Efficacité en % (0–100) d'un bâtiment selon ses ouvriers. */
export function efficiencyPercent(b: Building, rules: Rules): number {
  const rule = getBuildingRule(rules, b.type);
  if (rule.employees === 0) return b.hasRoad || !rule.needsRoad ? 100 : 0;
  return Math.floor((b.workers * 100) / rule.employees);
}

export function allocateLabour(state: GameState, rules: Rules): void {
  const city = state.city;
  const healthy = city.population - city.sick;
  city.workforce = Math.floor((healthy * rules.economy.workforcePercent) / 100);

  let jobs = 0;
  for (const b of state.buildings) {
    b.workers = 0;
    if (workplaceIsActive(b, rules)) jobs += getBuildingRule(rules, b.type).employees;
  }

  // Répartition par ordre de construction : déterministe et lisible pour le joueur.
  let available = city.workforce;
  for (const b of state.buildings) {
    if (available === 0) break;
    if (!workplaceIsActive(b, rules)) continue;
    const take = Math.min(getBuildingRule(rules, b.type).employees, available);
    b.workers = take;
    available -= take;
  }

  city.jobs = jobs;
  city.employed = city.workforce - available;
  city.unemployed = available;
}
