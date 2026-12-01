/** Agrège les statistiques de la cité affichées par l'interface. */

import type { Rules } from "../rules";
import { isHouse } from "../state";
import type { GameState } from "../state";

export function refreshCityStats(state: GameState, rules: Rules): void {
  let population = 0;
  let sick = 0;
  for (const b of state.buildings) {
    if (!isHouse(b, rules.houseBuildingId)) continue;
    population += b.residents;
    sick += b.sick;
  }
  state.city.population = population;
  state.city.sick = sick;
  state.city.strikingBuildings = state.buildings.filter((b) => b.onStrike).length;
}
