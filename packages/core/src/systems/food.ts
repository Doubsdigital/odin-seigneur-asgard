/**
 * Nourriture et besoins des maisons.
 *
 * Le grenier commun (stock « food ») est distribué aux maisons desservies par
 * un marché. Grenier vide + maisons desservies affamées = FAMINE (moral, maladies).
 * Les autres services reçus (eau, soins, loisirs, sécurité, foi) deviennent des
 * besoins couverts.
 */

import type { Need, Rules, ServiceKind } from "../rules";
import { isHouse } from "../state";
import type { GameState } from "../state";
import type { DayContext } from "./context";

const DIRECT_NEEDS: readonly Need[] = ["water", "health", "leisure", "security", "faith"];

/** Distribue la nourriture et calcule les besoins couverts de chaque maison. */
export function distributeFoodAndNeeds(state: GameState, rules: Rules, ctx: DayContext): void {
  const wasFamine = state.city.famine;
  const stock = state.city.stock;
  let hungry = false;

  for (const house of state.buildings) {
    if (!isHouse(house, rules.houseBuildingId)) continue;
    const services = ctx.coverage.get(house.id) ?? new Set();
    const met: Need[] = DIRECT_NEEDS.filter((n) => services.has(n as ServiceKind));

    if (services.has("market") && house.residents > 0) {
      const need = Math.ceil(house.residents / rules.food.residentsPerFoodUnit);
      if (stock.food >= need) {
        stock.food -= need;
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
