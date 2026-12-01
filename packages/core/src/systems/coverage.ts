/**
 * Couverture des services d'une maison :
 * - services fixes (puits, garde) : dans un rayon autour du bâtiment ;
 * - services portés par un marcheur (marché, soins, loisirs, foi) : actifs tant
 *   que le dernier passage du marcheur devant la maison est récent.
 *
 * Un service fixe ne fonctionne qu'à partir de 50 % d'ouvriers, avec accès
 * routier et hors grève.
 *
 * Complexité O(services × maisons) : suffisant pour le prototype. Une grille
 * spatiale remplacera cette boucle quand les cités grossiront (voir docs).
 */

import { getBuildingRule } from "../rules";
import type { Rules, ServiceKind } from "../rules";
import { isHouse } from "../state";
import type { GameState } from "../state";
import type { DayContext } from "./context";
import { providesService, withinRadius } from "./services";

export function computeCoverage(state: GameState, rules: Rules, ctx: DayContext): void {
  const houses = state.buildings.filter((b) => isHouse(b, rules.houseBuildingId));
  ctx.coverage = new Map(houses.map((h) => [h.id, new Set<ServiceKind>()]));
  for (const house of houses) {
    for (const [kind, until] of Object.entries(house.access) as Array<[ServiceKind, number]>) {
      if (until > state.tick) ctx.coverage.get(house.id)?.add(kind);
    }
  }

  for (const provider of state.buildings) {
    if (!providesService(provider, rules)) continue;
    const service = getBuildingRule(rules, provider.type).service;
    if (!service) continue;
    for (const house of houses) {
      if (withinRadius(provider, house, service.radius)) {
        ctx.coverage.get(house.id)?.add(service.kind);
      }
    }
  }
}
