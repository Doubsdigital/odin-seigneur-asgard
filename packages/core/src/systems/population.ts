/**
 * Migrations : les colons arrivent si la cité est attirante et repartent si le
 * moral s'effondre (ce qui vide les ateliers → pénurie d'ouvriers → spirale).
 */

import { getHousingLevel } from "../rules";
import type { Rules } from "../rules";
import { isHouse } from "../state";
import type { GameState } from "../state";
import type { DayContext } from "./context";

export function updatePopulation(state: GameState, rules: Rules, ctx: DayContext): void {
  const p = rules.population;
  const houses = state.buildings.filter((b) => isHouse(b, rules.houseBuildingId));

  if (state.city.mood >= p.immigrationMinMood) {
    let arrivals = p.immigrationPerDay;
    for (const house of houses) {
      if (arrivals === 0) break;
      if (!house.hasRoad) continue;
      const room = getHousingLevel(rules, house.level).capacity - house.residents;
      const settled = Math.min(room, arrivals);
      if (settled > 0) {
        house.residents += settled;
        arrivals -= settled;
      }
    }
  }

  const population = houses.reduce((sum, h) => sum + h.residents, 0);
  if (state.city.mood < p.emigrationBelowMood && population > 0) {
    let leaving = Math.ceil((population * p.emigrationPercentPerDay) / 100);
    const total = leaving;
    for (let i = houses.length - 1; i >= 0 && leaving > 0; i--) {
      const house = houses[i];
      if (!house) continue;
      const healthy = house.residents - house.sick;
      const gone = Math.min(healthy, leaving);
      house.residents -= gone;
      leaving -= gone;
    }
    if (total - leaving > 0) ctx.events.push({ type: "emigration", count: total - leaving });
  }
}
