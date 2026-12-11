/**
 * Évolution des maisons : de la hutte à la grande halle.
 *
 * - Monte d'un niveau si tous les besoins du niveau suivant sont couverts, si
 *   le quartier est assez attrayant et si le moral de la cité est suffisant.
 * - Redescend après plusieurs jours sans les besoins du niveau actuel ; les
 *   habitants en trop quittent la cité.
 * - Domaines de notables : ils restent entre les niveaux `elite`. Un domaine
 *   délaissé à son premier niveau voit la moitié de ses notables partir.
 */

import { getHousingLevel } from "../rules";
import type { HousingLevelRule, Rules } from "../rules";
import { isHouse } from "../state";
import type { Building, GameState } from "../state";
import type { DayContext } from "./context";
import { sendEmigrants } from "./walkers";

export function updateHousing(state: GameState, rules: Rules, ctx: DayContext): void {
  for (const house of state.buildings) {
    if (!isHouse(house, rules) || !house.hasRoad) continue;
    const current = getHousingLevel(rules, house.level);

    const below = rules.housingLevels[house.level - 1];
    if (!needsSatisfied(house, current)) {
      house.neglectDays++;
      if (house.neglectDays < rules.housing.devolveAfterDays) continue;
      if (!below || Boolean(below.elite) !== Boolean(current.elite)) {
        // Premier niveau de sa catégorie : impossible de descendre, les gens partent.
        house.neglectDays = 0;
        const gone = current.elite ? Math.ceil(house.residents / 2) : 0;
        if (gone > 0) {
          house.residents -= gone;
          house.sick = Math.min(house.sick, house.residents);
          sendEmigrants(state, rules, house, gone);
        }
        continue;
      }
      {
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
      Boolean(next.elite) === Boolean(current.elite) &&
      house.residents > 0 &&
      needsSatisfied(house, next) &&
      state.city.mood >= next.minMood
    ) {
      house.level++;
      ctx.events.push({ type: "houseEvolved", buildingId: house.id, level: house.level });
    }
  }
}

export function needsSatisfied(house: Building, level: HousingLevelRule): boolean {
  if (house.appeal < (level.minAppeal ?? -Infinity)) return false;
  return level.needs.every((n) => house.needsMet.includes(n));
}
