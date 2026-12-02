/**
 * Production.
 *
 * - Ateliers à ouvriers (`production.gather`) : la production vient UNIQUEMENT
 *   des allers-retours de leurs ouvriers (voir walkers.ts) — bûcheron qui abat
 *   un arbre, chasseur qui rapporte un cerf, fermier qui fait mûrir le champ.
 * - Autres ateliers : production quotidienne selon les ouvriers.
 *
 * Dans les deux cas la production attend dans l'atelier (`stored`) qu'un
 * porteur l'emporte à pied jusqu'à un entrepôt qui a de la place.
 * En hiver, certains ateliers ralentissent ou s'arrêtent (`winterPercent`).
 */

import { getBuildingRule } from "../rules";
import type { Rules } from "../rules";
import type { GameState } from "../state";
import { efficiencyPercent } from "./labour";
import { pathToStorage, storedCap } from "./walkers";

export function produceResources(state: GameState, rules: Rules, winter: boolean): void {
  for (const b of state.buildings) {
    const production = getBuildingRule(rules, b.type).production;
    if (!production) continue;
    b.delivering = b.hasRoad && pathToStorage(state, rules, b) !== null;
    if (b.onStrike || production.gather) continue;
    const seasonPercent = winter ? (production.winterPercent ?? 100) : 100;
    const amount = Math.floor(
      (production.perDay * efficiencyPercent(b, rules) * seasonPercent) / 10_000,
    );
    b.stored = Math.min(storedCap(rules, b), b.stored + amount);
  }
}
