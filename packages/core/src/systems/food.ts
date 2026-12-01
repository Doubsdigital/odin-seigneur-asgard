/**
 * Nourriture : production des fermes et pêcheries vers le grenier commun,
 * puis distribution aux maisons desservies par un marché.
 *
 * Grenier vide + maisons desservies affamées = FAMINE (moral, maladies).
 */

import { getBuildingRule } from "../rules";
import type { Need, Rules } from "../rules";
import { isHouse } from "../state";
import type { GameState } from "../state";
import type { DayContext } from "./context";
import { efficiencyPercent } from "./labour";

export function produceFood(state: GameState, rules: Rules): void {
  for (const b of state.buildings) {
    const production = getBuildingRule(rules, b.type).production;
    if (!production || b.onStrike) continue;
    state.city.foodStock += Math.floor((production.perDay * efficiencyPercent(b, rules)) / 100);
  }
}

/** Distribue la nourriture et calcule les besoins couverts de chaque maison. */
export function distributeFoodAndNeeds(state: GameState, rules: Rules, ctx: DayContext): void {
  const wasFamine = state.city.famine;
  let hungry = false;

  for (const house of state.buildings) {
    if (!isHouse(house, rules.houseBuildingId)) continue;
    const services = ctx.coverage.get(house.id) ?? new Set();
    const met: Need[] = [];
    if (services.has("water")) met.push("water");
    if (services.has("health")) met.push("health");
    if (services.has("leisure")) met.push("leisure");
    if (services.has("security")) met.push("security");

    if (services.has("market") && house.residents > 0) {
      const need = Math.ceil(house.residents / rules.food.residentsPerFoodUnit);
      if (state.city.foodStock >= need) {
        state.city.foodStock -= need;
        met.push("food");
      } else {
        hungry = true;
      }
    }
    house.needsMet = met;
  }

  state.city.famine = hungry;
  if (hungry && !wasFamine) ctx.events.push({ type: "famine" });
  if (!hungry && wasFamine) ctx.events.push({ type: "famineEnded" });
}
