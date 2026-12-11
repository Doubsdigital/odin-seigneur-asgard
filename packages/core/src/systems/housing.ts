/**
 * Évolution des maisons : de la hutte à la grande halle.
 *
 * - Monte d'un niveau si tous les besoins du niveau suivant sont couverts, si
 *   le quartier est assez attrayant et si le moral de la cité est suffisant.
 * - Redescend après plusieurs jours sans les besoins du niveau actuel ; les
 *   habitants en trop quittent la cité.
 */

import { getHousingLevel } from "../rules";
import type { HousingLevelRule, Rules } from "../rules";
import { isHouse } from "../state";
import type { Building, GameState } from "../state";
import type { DayContext } from "./context";

export function updateHousing(state: GameState, rules: Rules, ctx: DayContext): void {
  for (const house of state.buildings) {
    if (!isHouse(house, rules.houseBuildingId) || !house.hasRoad) continue;
    const current = getHousingLevel(rules, house.level);

    if (!needsSatisfied(house, current)) {
      house.neglectDays++;
      if (house.level > 0 && house.neglectDays >= rules.housing.devolveAfterDays) {
        house.level--;
        house.neglectDays = 0;
        const capacity = getHousingLevel(rules, house.level).capacity;
        house.residents = Math.min(house.residents, capacity);
        house.sick = Math.min(house.sick, house.residents);
        ctx.events.push({ type: "houseDevolved", buildingId: house.id, level: house.level });
      }
      continue;
    }

    house.neglectDays = 0;
    const next = rules.housingLevels[house.level + 1];
    if (
      next &&
      house.residents > 0 &&
      needsSatisfied(house, next) &&
      state.city.mood >= next.minMood
    ) {
      house.level++;
      ctx.events.push({ type: "houseEvolved", buildingId: house.id, level: house.level });
    }
  }
}

function needsSatisfied(house: Building, level: HousingLevelRule): boolean {
  if (house.appeal < (level.minAppeal ?? -Infinity)) return false;
  return level.needs.every((n) => house.needsMet.includes(n));
}
