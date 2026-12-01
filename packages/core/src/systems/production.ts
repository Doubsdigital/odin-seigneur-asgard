/**
 * Production : chaque atelier (ferme, bûcheron, carrière, mine…) remplit sa
 * propre réserve selon ses ouvriers. Ce sont ses porteurs (voir walkers.ts) qui
 * l'emportent à pied jusqu'à un entrepôt : la ressource n'entre dans le stock
 * de la cité qu'à leur arrivée. Réserve pleine (pas d'entrepôt joignable) =
 * production perdue.
 *
 * En hiver, certains ateliers ralentissent ou s'arrêtent (`winterPercent`).
 */

import { getBuildingRule } from "../rules";
import type { Rules } from "../rules";
import type { GameState } from "../state";
import { efficiencyPercent } from "./labour";
import { pathToStorage } from "./walkers";

export function produceResources(state: GameState, rules: Rules, winter: boolean): void {
  const cap = rules.walkers.carrierLoad * rules.walkers.maxStored;
  for (const b of state.buildings) {
    const production = getBuildingRule(rules, b.type).production;
    if (!production) continue;
    b.delivering = b.hasRoad && pathToStorage(state, rules, b) !== null;
    if (b.onStrike) continue;
    const seasonPercent = winter ? (production.winterPercent ?? 100) : 100;
    const amount = Math.floor(
      (production.perDay * efficiencyPercent(b, rules) * seasonPercent) / 10_000,
    );
    b.stored = Math.min(cap, b.stored + amount);
  }
}
