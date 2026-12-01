/**
 * Main-d'œuvre : population active, emplois, chômage, pénurie d'ouvriers.
 *
 * - Trop peu d'ouvriers → les bâtiments tournent au ralenti (services coupés).
 * - Trop peu d'emplois → chômage → baisse du moral (voir mood.ts).
 * Les bâtiments en grève ne prennent pas d'ouvriers (et ne versent pas de salaires).
 * Quand il en manque, la nourriture est servie en premier (voir `labourPriority`).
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

  // Répartition par priorité de catégorie (nourriture d'abord…), puis par ordre de
  // construction : déterministe et lisible pour le joueur.
  const priority = rules.economy.labourPriority;
  const rank = (b: Building): number => {
    const i = priority.indexOf(getBuildingRule(rules, b.type).category);
    return i === -1 ? priority.length : i;
  };
  const workplaces = state.buildings
    .filter((b) => workplaceIsActive(b, rules))
    .sort((a, b) => rank(a) - rank(b) || a.id - b.id);

  let available = city.workforce;
  for (const b of workplaces) {
    if (available === 0) break;
    const take = Math.min(getBuildingRule(rules, b.type).employees, available);
    b.workers = take;
    available -= take;
  }

  city.jobs = jobs;
  city.employed = city.workforce - available;
  city.unemployed = available;
}
