/**
 * Migrations : les colons arrivent si la cité est attirante et repartent si le
 * moral s'effondre (ce qui vide les ateliers → pénurie d'ouvriers → spirale).
 *
 * Les colons arrivent par la route d'entrée de la carte et ne s'installent
 * qu'en arrivant : une maison non reliée à cette route n'en reçoit pas. Les
 * émigrants repartent à pied par la sortie (voir walkers.ts).
 */

import { getDifficulty, getHousingLevel, getWageSetting } from "../rules";
import type { Rules } from "../rules";
import { isEliteHouse, isHouse } from "../state";
import type { GameState } from "../state";
import type { DayContext } from "./context";
import { entryNetwork, linkedToEntry } from "../world/entry";
import { sendEmigrants, sendSettlers } from "./walkers";

export function updatePopulation(state: GameState, rules: Rules, ctx: DayContext): void {
  const p = rules.population;
  const houses = state.buildings.filter((b) => isHouse(b, rules));

  // Zeus : des salaires trop bas découragent tous les colons.
  const lowWages = getWageSetting(rules, state.city.wageSetting).blocksImmigration === true;
  // Zeus : trop de chômeurs, et les colons ne viennent plus chercher du travail.
  const { unemployed, workforce } = state.city;
  const tooManyJobless =
    p.unemploymentBlockPercent !== undefined &&
    unemployed > (p.unemploymentBlockMin ?? 0) &&
    unemployed * 100 > workforce * p.unemploymentBlockPercent;
  if (state.city.mood >= p.immigrationMinMood && !lowWages && !tooManyJobless) {
    let arrivals = p.immigrationPerDay;
    const network = state.entry ? entryNetwork(state, rules) : null;
    for (const house of houses) {
      if (arrivals === 0) break;
      if (!house.hasRoad) continue;
      if (network && !linkedToEntry(state, rules, network, house)) continue;
      // Les notables ne s'installent que dans un quartier assez beau.
      const level = getHousingLevel(rules, house.level);
      if (isEliteHouse(house, rules) && house.appeal < (level.minAppeal ?? 0)) continue;
      let room = getHousingLevel(rules, house.level).capacity - house.residents - house.incoming;
      while (room > 0 && arrivals > 0) {
        const group = Math.min(room, arrivals, rules.walkers.settlerGroup);
        sendSettlers(state, rules, house, group);
        room -= group;
        arrivals -= group;
      }
    }
  }

  const population = houses.reduce((sum, h) => sum + h.residents, 0);
  if (state.city.mood < p.emigrationBelowMood && population > 0) {
    const unrest = getDifficulty(rules, state.city.difficulty).unrestPercent;
    let leaving = Math.ceil((population * p.emigrationPercentPerDay * unrest) / 10000);
    const total = leaving;
    for (let i = houses.length - 1; i >= 0 && leaving > 0; i--) {
      const house = houses[i];
      if (!house) continue;
      const healthy = house.residents - house.sick;
      const gone = Math.min(healthy, leaving);
      house.residents -= gone;
      leaving -= gone;
      if (gone > 0) sendEmigrants(state, rules, house, gone);
    }
    if (total - leaving > 0) ctx.events.push({ type: "emigration", count: total - leaving });
  }
}
