/**
 * Nourriture et besoins des maisons.
 *
 * Chaque maison mange dans son propre garde-manger, rempli par la marchande à
 * son passage (elle-même approvisionnée au grenier par l'acheteur du marché).
 * Maison mal desservie = pas de besoin « nourriture » (elle n'évolue pas).
 * Maisons affamées alors que les greniers sont vides = FAMINE (moral, maladies). Les autres services reçus (eau, soins, loisirs, sécurité, foi)
 * deviennent des besoins couverts.
 */

import type { Need, Rules, ServiceKind } from "../rules";
import { isHouse } from "../state";
import type { GameState } from "../state";
import type { DayContext } from "./context";

const DIRECT_NEEDS: readonly Need[] = ["water", "health", "leisure", "security", "faith"];

/** Fait manger les maisons et calcule leurs besoins couverts. */
export function distributeFoodAndNeeds(state: GameState, rules: Rules, ctx: DayContext): void {
  const wasFamine = state.city.famine;
  let hungry = false;

  for (const house of state.buildings) {
    if (!isHouse(house, rules.houseBuildingId)) continue;
    const services = ctx.coverage.get(house.id) ?? new Set();
    const met: Need[] = DIRECT_NEEDS.filter((n) => services.has(n as ServiceKind));

    if (house.residents > 0) {
      const need = Math.ceil(house.residents / rules.food.residentsPerFoodUnit);
      if (house.pantry >= need) {
        house.pantry -= need;
        met.push("food");
      } else if (services.has("market")) {
        house.pantry = 0;
        hungry = true;
      }
    }
    house.needsMet = met;
  }

  state.city.famine = hungry && state.city.stock.food <= 0;
  if (state.city.famine && !wasFamine) ctx.events.push({ type: "famine" });
  if (!state.city.famine && wasFamine) ctx.events.push({ type: "famineEnded" });
}
