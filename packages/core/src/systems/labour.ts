/**
 * Main-d'œuvre : population active, emplois, chômage, pénurie d'ouvriers.
 *
 * Un atelier n'embauche que si son recruteur, en marchant dans les rues, a
 * trouvé des maisons habitées (voir walkers.ts).
 *
 * - Trop peu d'ouvriers → les bâtiments tournent au ralenti (services coupés).
 * - Trop peu d'emplois → chômage → baisse du moral (voir mood.ts).
 * Les bâtiments en grève ne prennent pas d'ouvriers (et ne versent pas de salaires).
 * Quand il en manque, la nourriture est servie en premier (voir `labourPriority`).
 */

import { getBuildingRule, getDifficulty } from "../rules";
import type { Rules } from "../rules";
import type { Building, GameState } from "../state";

export function workplaceIsActive(b: Building, rules: Rules): boolean {
  const rule = getBuildingRule(rules, b.type);
  return rule.employees > 0 && (b.hasRoad || !rule.needsRoad) && !b.onStrike;
}

/** Le recruteur de l'atelier a-t-il trouvé des maisons habitées récemment ? */
export function hasLabourAccess(b: Building, tick: number): boolean {
  return b.laborUntil > tick;
}

/** Efficacité en % (0–100) d'un bâtiment selon ses ouvriers. */
export function efficiencyPercent(b: Building, rules: Rules): number {
  const rule = getBuildingRule(rules, b.type);
  if (rule.employees === 0) return b.hasRoad || !rule.needsRoad ? 100 : 0;
  return Math.floor((b.workers * 100) / rule.employees);
}

export function allocateLabour(state: GameState, rules: Rules): void {
  const city = state.city;
  // Les notables ne travaillent pas.
  const healthy = Math.max(0, city.population - city.elite - city.sick);
  city.workforce = Math.floor((healthy * workforcePercent(state, rules)) / 100);

  // Un atelier dont le recruteur n'a encore trouvé personne ne compte pas ses postes.
  const hiring = (b: Building): boolean =>
    workplaceIsActive(b, rules) && hasLabourAccess(b, state.tick);
  let jobs = 0;
  for (const b of state.buildings) {
    b.workers = 0;
    if (hiring(b)) jobs += getBuildingRule(rules, b.type).employees;
  }

  // Répartition par priorité de catégorie (nourriture d'abord…), puis par ordre de
  // construction : déterministe et lisible pour le joueur.
  const priority = rules.economy.labourPriority;
  const rank = (b: Building): number => {
    const i = priority.indexOf(getBuildingRule(rules, b.type).category);
    return i === -1 ? priority.length : i;
  };
  const workplaces = state.buildings
    .filter(hiring)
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

/** Part des habitants qui travaillent : dépend de la difficulté et du salaire (Zeus). */
export function workforcePercent(state: GameState, rules: Rules): number {
  return getDifficulty(rules, state.city.difficulty).workforcePercent[state.city.wageSetting] ?? 0;
}
