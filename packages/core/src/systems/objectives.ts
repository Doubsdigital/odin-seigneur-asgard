/**
 * Objectifs du scénario, victoire et défaite.
 *
 * Évalués dans le moteur (et non dans l'interface) pour qu'en multijoueur tous
 * les joueurs voient la même victoire au même instant.
 */

import type { Objective, Rules } from "../rules";
import { isHouse } from "../state";
import type { GameState } from "../state";
import type { DayContext } from "./context";

export interface ObjectiveProgress {
  value: number;
  target: number;
}

export function objectiveProgress(state: GameState, rules: Rules, o: Objective): ObjectiveProgress {
  switch (o.kind) {
    case "population":
      return { value: state.city.population, target: o.target };
    case "treasury":
      return { value: state.city.treasury, target: o.target };
    case "housingLevel":
      return {
        value: state.buildings.filter(
          (b) => isHouse(b, rules.houseBuildingId) && b.level >= o.level,
        ).length,
        target: o.count,
      };
    case "favor":
      return { value: state.gods[o.god] ?? 0, target: o.target };
    case "monstersSlain":
      return { value: state.monstersSlain, target: o.target };
    case "building":
      return {
        value: state.buildings.filter((b) => b.type === o.building).length,
        target: o.count,
      };
  }
}

export function updateObjectives(state: GameState, rules: Rules, ctx: DayContext): void {
  state.peakPopulation = Math.max(state.peakPopulation, state.city.population);
  if (state.outcome !== "playing") return;

  for (const o of rules.objectives) {
    if (state.objectivesDone.includes(o.id)) continue;
    const { value, target } = objectiveProgress(state, rules, o);
    if (value >= target) {
      state.objectivesDone.push(o.id);
      ctx.events.push({ type: "objectiveCompleted", objective: o.id });
    }
  }
  if (rules.objectives.length > 0 && state.objectivesDone.length === rules.objectives.length) {
    state.outcome = "won";
    ctx.events.push({ type: "victory" });
  } else if (state.peakPopulation >= rules.defeatAfterPopulation && state.city.population === 0) {
    state.outcome = "lost";
    ctx.events.push({ type: "defeat" });
  }
}
