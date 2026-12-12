/**
 * Objectifs du scénario, victoire et défaite.
 *
 * Évalués dans le moteur (et non dans l'interface) pour qu'en multijoueur tous
 * les joueurs voient la même victoire au même instant.
 */

import type { Objective, Rules } from "../rules";
import { isHouse, sanctuaryRemaining } from "../state";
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
        value: state.buildings.filter((b) => isHouse(b, rules) && b.level >= o.level).length,
        target: o.count,
      };
    case "favor":
      return { value: state.gods[o.god] ?? 0, target: o.target };
    case "monstersSlain":
      return { value: state.monstersSlain, target: o.target };
    case "building":
      return {
        // Un sanctuaire ne compte qu'une fois achevé.
        value: state.buildings.filter(
          (b) => b.type === o.building && sanctuaryRemaining(b, rules) <= 0,
        ).length,
        target: o.count,
      };
    case "routes":
      return { value: state.world.routes.length, target: o.target };
    case "allies":
      return { value: state.world.allies.length, target: o.target };
    case "invasionsRepelled":
      return { value: state.invasionsRepelled, target: o.target };
    case "questsDone":
      return { value: state.questsDone, target: o.target };
    case "vassals":
      return { value: state.world.vassals?.length ?? 0, target: o.target };
  }
}

export function updateObjectives(state: GameState, rules: Rules, ctx: DayContext): void {
  state.peakPopulation = Math.max(state.peakPopulation, state.city.population);
  if (state.outcome !== "playing") return;

  const { objectives, defeatAfterPopulation } = state.scenario;
  for (const o of objectives) {
    if (state.objectivesDone.includes(o.id)) continue;
    const { value, target } = objectiveProgress(state, rules, o);
    if (value >= target) {
      state.objectivesDone.push(o.id);
      ctx.events.push({ type: "objectiveCompleted", objective: o.id });
    }
  }
  if (objectives.length > 0 && state.objectivesDone.length === objectives.length) {
    state.outcome = "won";
    ctx.events.push({ type: "victory" });
  } else if (state.peakPopulation >= defeatAfterPopulation && state.city.population === 0) {
    state.outcome = "lost";
    ctx.events.push({ type: "defeat" });
  }
}
