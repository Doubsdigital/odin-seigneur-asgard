/**
 * Boucle de simulation : `step` avance la partie d'UN tick.
 *
 * Propriétés garanties :
 * - Déterministe : même état + mêmes commandes = même résultat, sur toute machine.
 * - Indépendante de l'affichage et de l'horloge réelle (le client décide du rythme).
 *
 * Ordre d'une journée (chaque maillon nourrit le suivant) :
 *   accès routier → main-d'œuvre → production → services → nourriture
 *   → santé → logements → migrations → moral → grèves → émeutes → stats
 * puis, en fin de mois : impôts et salaires.
 */

import { applyCommand } from "./commands";
import type { Command, CommandResult } from "./commands";
import type { GameEvent } from "./events";
import type { Rules } from "./rules";
import type { GameState } from "./state";
import { dateFromTick } from "./time";
import { refreshRoadAccess } from "./systems/access";
import { createDayContext } from "./systems/context";
import { computeCoverage } from "./systems/coverage";
import { runMonthlyEconomy } from "./systems/economy";
import { distributeFoodAndNeeds, produceFood } from "./systems/food";
import { updateHealth } from "./systems/health";
import { updateHousing } from "./systems/housing";
import { allocateLabour } from "./systems/labour";
import { updateMood } from "./systems/mood";
import { updatePopulation } from "./systems/population";
import { refreshCityStats } from "./systems/stats";
import { updateRiots, updateStrikes } from "./systems/unrest";

export interface StepResult {
  commandResults: CommandResult[];
  events: GameEvent[];
}

export function step(
  state: GameState,
  rules: Rules,
  commands: readonly Command[] = [],
): StepResult {
  const commandResults = commands.map((c) => applyCommand(state, rules, c));
  const events: GameEvent[] = [];

  state.tick++;
  if (state.tick % rules.time.ticksPerDay === 0) {
    runDay(state, rules, events);
  }
  return { commandResults, events };
}

function runDay(state: GameState, rules: Rules, events: GameEvent[]): void {
  const ctx = createDayContext(events);

  refreshCityStats(state, rules);
  refreshRoadAccess(state, rules);
  allocateLabour(state, rules);
  produceFood(state, rules);
  computeCoverage(state, rules, ctx);
  distributeFoodAndNeeds(state, rules, ctx);
  updateHealth(state, rules, ctx);
  updateHousing(state, rules, ctx);
  updatePopulation(state, rules, ctx);
  refreshCityStats(state, rules);
  updateMood(state, rules);
  updateStrikes(state, rules, ctx);
  updateRiots(state, rules, ctx);
  refreshCityStats(state, rules);

  const date = dateFromTick(state.tick, rules);
  if (date.day === 0) runMonthlyEconomy(state, rules, ctx, date);
}
