/**
 * Guilde des tailleurs de pierre : une avenue posée n'est d'abord qu'un
 * chantier (un chemin de terre). Les artisans de la guilde la pavent avec la
 * pierre que leur acheteur rapporte de l'entrepôt ; une fois pavée, elle
 * embellit le quartier.
 */

import { getBuildingRule } from "../rules";
import type { Rules } from "../rules";
import { isPaved } from "../state";
import type { Building, GameState } from "../state";
import { footprintDistance } from "./appeal";
import { efficiencyPercent } from "./labour";

/** Avenues en chantier dans le rayon d'une guilde, les plus proches d'abord. */
export function avenuesToPave(
  state: GameState,
  rules: Rules,
  guild: Building,
  range: number,
): Building[] {
  const out: Array<[number, Building]> = [];
  for (const b of state.buildings) {
    if (isPaved(b, rules)) continue;
    const d = footprintDistance(guild, b);
    if (d <= range) out.push([d, b]);
  }
  out.sort((a, b) => a[0] - b[0] || a[1].id - b[1].id);
  return out.map(([, b]) => b);
}

/** Chaque jour : les artisans posent la pierre sur les avenues en chantier. */
export function paveAvenues(state: GameState, rules: Rules): void {
  for (const guild of state.buildings) {
    const paving = getBuildingRule(rules, guild.type).paving;
    if (!paving || guild.onStrike) continue;
    let budget = Math.floor((paving.stonePerDay * efficiencyPercent(guild, rules)) / 100);
    if (budget <= 0) continue;
    for (const avenue of avenuesToPave(state, rules, guild, paving.range)) {
      const need = getBuildingRule(rules, avenue.type).pave!.stone - (avenue.built.stone ?? 0);
      const used = Math.min(budget, guild.goods.stone ?? 0, need);
      if (used <= 0) break;
      guild.goods.stone = (guild.goods.stone ?? 0) - used;
      avenue.built.stone = (avenue.built.stone ?? 0) + used;
      budget -= used;
      if (budget <= 0) break;
    }
  }
}
