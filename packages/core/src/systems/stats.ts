/** Agrège les statistiques de la cité affichées par l'interface. */

import type { Rules } from "../rules";
import { isEliteHouse, isHouse } from "../state";
import type { GameState } from "../state";

export function refreshCityStats(state: GameState, rules: Rules): void {
  let population = 0;
  let sick = 0;
  let elite = 0;
  for (const b of state.buildings) {
    if (!isHouse(b, rules)) continue;
    population += b.residents;
    if (isEliteHouse(b, rules)) elite += b.residents;
    sick += b.sick;
  }
  state.city.population = population;
  state.city.sick = sick;
  state.city.elite = elite;
  state.city.strikingBuildings = state.buildings.filter((b) => b.onStrike).length;
}
