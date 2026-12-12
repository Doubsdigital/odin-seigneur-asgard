/**
 * Troubles sociaux.
 *
 * - Grèves : sous un certain moral, des ateliers cessent le travail (plus de
 *   production ni de service, mais plus de salaires non plus).
 * - Émeutes : sous un moral critique, un bâtiment peut être détruit, sauf s'il
 *   est protégé par un poste de garde.
 */

import { chancePerMille, nextInt } from "../rng";
import { getBuildingRule, getDifficulty, scaled, isRoadType } from "../rules";
import type { Rules } from "../rules";
import type { GameState } from "../state";
import { removeBuilding } from "../commands";
import type { DayContext } from "./context";
import { isCoveredBy } from "./services";
import { refreshRoadAccess } from "./access";

export function updateStrikes(state: GameState, rules: Rules, ctx: DayContext): void {
  const u = rules.unrest;
  const mood = state.city.mood;
  const unrest = getDifficulty(rules, state.city.difficulty).unrestPercent;
  const before = state.buildings.filter((b) => b.onStrike).length;

  for (const b of state.buildings) {
    if (getBuildingRule(rules, b.type).employees === 0) continue;
    if (
      !b.onStrike &&
      mood < u.strikeBelowMood &&
      chancePerMille(state, scaled(u.strikeStartPerMille, unrest))
    ) {
      b.onStrike = true;
    } else if (
      b.onStrike &&
      mood >= u.strikeEndAboveMood &&
      chancePerMille(state, u.strikeEndPerMille)
    ) {
      b.onStrike = false;
    }
  }

  const after = state.buildings.filter((b) => b.onStrike).length;
  state.city.strikingBuildings = after;
  if (before === 0 && after > 0) ctx.events.push({ type: "strikeStarted", buildings: after });
  if (before > 0 && after === 0) ctx.events.push({ type: "strikeEnded" });
}

export function updateRiots(state: GameState, rules: Rules, ctx: DayContext): void {
  const u = rules.unrest;
  if (state.city.mood >= u.riotBelowMood) return;
  const unrest = getDifficulty(rules, state.city.difficulty).unrestPercent;
  if (!chancePerMille(state, scaled(u.riotPerMille, unrest))) return;

  const targets = state.buildings.filter((b) => !isRoadType(rules, b.type));
  if (targets.length === 0) return;
  const target = targets[nextInt(state, targets.length)];
  if (!target) return;

  if (isCoveredBy(state, rules, target, "security")) {
    ctx.events.push({ type: "riotQuelled", buildingId: target.id });
    return;
  }
  removeBuilding(state, target);
  refreshRoadAccess(state, rules);
  ctx.events.push({ type: "riot", buildingId: target.id, buildingType: target.type });
}
