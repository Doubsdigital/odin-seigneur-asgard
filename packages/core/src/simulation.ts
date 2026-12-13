/**
 * Boucle de simulation : `step` avance la partie d'UN tick.
 *
 * Propriétés garanties :
 * - Déterministe : même état + mêmes commandes = même résultat, sur toute machine.
 * - Indépendante de l'affichage et de l'horloge réelle (le client décide du rythme).
 *
 * Chaque tick : les personnages (porteurs, marcheurs, recruteurs, colons) et
 * les monstres se déplacent.
 * Ordre d'une journée (chaque maillon nourrit le suivant) :
 *   accès routier → main-d'œuvre → production (porteurs) → services → nourriture
 *   → chauffage → santé → logements → migrations → faveur des dieux → moral
 *   → grèves → émeutes → défense → objectifs
 * et, en début de mois : impôts, salaires, commerce, dieux, monstres.
 */

import { applyCommand } from "./commands";
import type { Command, CommandResult } from "./commands";
import type { GameEvent } from "./events";
import type { Rules } from "./rules";
import type { GameState } from "./state";
import { isWinterMonth } from "./rules";
import { dateFromTick } from "./time";
import { refreshRoadAccess } from "./systems/access";
import { createDayContext } from "./systems/context";
import { computeAppeal } from "./systems/appeal";
import { computeCoverage } from "./systems/coverage";
import { runMonthlyEconomy } from "./systems/economy";
import { distributeFoodAndNeeds } from "./systems/food";
import { updateCollapse, updateFire } from "./systems/fire";
import { updateHealth } from "./systems/health";
import { updateHousing } from "./systems/housing";
import { allocateLabour } from "./systems/labour";
import { paveAvenues } from "./systems/paving";
import {
  applyPendingHelp,
  buildSanctuaries,
  divineDay,
  maybeSpawnLoki,
  moveAvatars,
} from "./systems/divine";
import { armyDay, armyMonth, fightBattle } from "./systems/army";
import { diplomacyDay, diplomacyMonth } from "./systems/diplomacy";
import { expeditionDay, vassalTribute } from "./systems/expedition";
import { updateSquad } from "./systems/squad";
import { heroesDay, maybeOfferQuest, moveHeroes } from "./systems/heroes";
import { defendCity, maybeSpawnMonster, moveMonsters } from "./systems/monsters";
import { updateMood } from "./systems/mood";
import { updateObjectives } from "./systems/objectives";
import { updatePopulation } from "./systems/population";
import { produceResources } from "./systems/production";
import { monthlyDivineEvents, updateFavor } from "./systems/religion";
import { announceSeason, heatHouses } from "./systems/seasons";
import { updateWalkers } from "./systems/walkers";
import { moveAnimals, updateNature } from "./systems/nature";
import { emptyStorages, syncStock } from "./systems/stock";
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
  updateWalkers(state, rules);
  moveAnimals(state, rules);
  if (state.monsters.length > 0) moveMonsters(state, rules, createDayContext(events));
  if (state.avatars.length > 0) moveAvatars(state, rules, createDayContext(events));
  if (state.heroes.length > 0 || state.pendingQuestStart)
    moveHeroes(state, rules, createDayContext(events));
  if (state.pendingHelp.length > 0) applyPendingHelp(state, rules, createDayContext(events));
  if (state.squad) updateSquad(state, rules, createDayContext(events));
  if (state.battle && state.battle.end === undefined)
    fightBattle(state, rules, createDayContext(events));
  if (state.tick % rules.time.ticksPerDay === 0) {
    runDay(state, rules, events);
  }
  syncStock(state, rules);
  return { commandResults, events };
}

function runDay(state: GameState, rules: Rules, events: GameEvent[]): void {
  const ctx = createDayContext(events);
  const date = dateFromTick(state.tick, rules);
  const winter = isWinterMonth(rules, date.month);

  announceSeason(rules, date, ctx);
  updateNature(state, rules);
  refreshCityStats(state, rules);
  refreshRoadAccess(state, rules);
  allocateLabour(state, rules);
  produceResources(state, rules, winter);
  emptyStorages(state, rules);
  buildSanctuaries(state, rules, ctx);
  paveAvenues(state, rules);
  computeCoverage(state, rules, ctx);
  computeAppeal(state, rules);
  distributeFoodAndNeeds(state, rules, ctx);
  heatHouses(state, rules, winter, ctx);
  updateHealth(state, rules, ctx);
  updateFire(state, rules, ctx);
  updateCollapse(state, rules, ctx);
  updateHousing(state, rules, ctx);
  updatePopulation(state, rules, ctx);
  refreshCityStats(state, rules);
  updateFavor(state, rules);
  updateMood(state, rules);
  updateStrikes(state, rules, ctx);
  updateRiots(state, rules, ctx);
  defendCity(state, rules, ctx);
  divineDay(state, rules, ctx);
  heroesDay(state, rules, ctx);
  diplomacyDay(state, rules, ctx);
  expeditionDay(state, rules, ctx);
  armyDay(state, rules, ctx);
  refreshCityStats(state, rules);

  if (date.day === 0) {
    runMonthlyEconomy(state, rules, ctx, date);
    monthlyDivineEvents(state, rules, ctx);
    maybeSpawnMonster(state, rules, date, ctx);
    maybeSpawnLoki(state, rules, date, ctx);
    maybeOfferQuest(state, rules, date, ctx);
    diplomacyMonth(state, rules, ctx);
    vassalTribute(state, rules, ctx);
    armyMonth(state, rules, date, ctx);
  }
  updateObjectives(state, rules, ctx);
}
