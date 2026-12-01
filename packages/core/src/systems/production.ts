/**
 * Production et logistique.
 *
 * Chaque producteur (ferme, bûcheron, carrière, mine…) remplit sa part du stock
 * commun, mais seulement si un entrepôt acceptant sa ressource est à portée :
 * ce sont les porteurs qui font le trajet. Sans entrepôt, la récolte pourrit.
 *
 * En hiver, certains producteurs ralentissent ou s'arrêtent (`winterPercent`).
 */

import { getBuildingRule } from "../rules";
import type { Resource, Rules } from "../rules";
import type { Building, GameState } from "../state";
import { efficiencyPercent } from "./labour";
import { withinRadius } from "./services";

/** Entrepôt en état de recevoir des livraisons. */
export function storageIsActive(b: Building, rules: Rules): boolean {
  const rule = getBuildingRule(rules, b.type);
  if (!rule.storage || b.onStrike || (rule.needsRoad && !b.hasRoad)) return false;
  return efficiencyPercent(b, rules) >= 50;
}

/** Un entrepôt actif acceptant `resource` est-il à portée de ce producteur ? */
export function hasStorageFor(
  state: GameState,
  rules: Rules,
  producer: Building,
  resource: Resource,
): boolean {
  return state.buildings.some((s) => {
    const storage = getBuildingRule(rules, s.type).storage;
    return (
      storage !== undefined &&
      storage.resources.includes(resource) &&
      storageIsActive(s, rules) &&
      withinRadius(s, producer, storage.radius)
    );
  });
}

export function produceResources(state: GameState, rules: Rules, winter: boolean): void {
  for (const b of state.buildings) {
    const production = getBuildingRule(rules, b.type).production;
    if (!production) continue;
    b.delivering = hasStorageFor(state, rules, b, production.resource);
    if (b.onStrike || !b.delivering) continue;
    const seasonPercent = winter ? (production.winterPercent ?? 100) : 100;
    const amount = Math.floor(
      (production.perDay * efficiencyPercent(b, rules) * seasonPercent) / 10_000,
    );
    state.city.stock[production.resource] += amount;
  }
}
