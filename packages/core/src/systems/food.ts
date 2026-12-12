/**
 * Nourriture et besoins des maisons.
 *
 * Chaque maison mange dans son propre garde-manger, rempli par la marchande à
 * son passage (elle-même approvisionnée au grenier par l'acheteur du marché).
 * Maison mal desservie = pas de besoin « nourriture » (elle n'évolue pas).
 * Maisons affamées alors que les greniers sont vides = FAMINE (moral, maladies). Les autres services reçus (eau, soins, loisirs, sécurité, foi)
 * deviennent des besoins couverts.
 *
 * Biens (laine, huile, hydromel) : la marchande les dépose dans `house.goods` ;
 * la maison en consomme régulièrement. Un bien en réserve = besoin couvert.
 */

import { FEAST_SOURCES, HOUSE_GOODS, getBuildingRule } from "../rules";
import { CULTURE_PILLARS_NEEDED, CULTURE_SERVICES } from "../rules";
import type { HouseGood, Need, Rules, ServiceKind } from "../rules";
import { isHouse } from "../state";
import type { GameState } from "../state";
import type { DayContext } from "./context";

const DIRECT_NEEDS: readonly Need[] = ["water", "health", "leisure", "security", "faith", "bath"];

/** Unités d'un bien consommées par une maison à chaque tournée de consommation. */
export function goodsPerRound(rules: Rules, residents: number, good: HouseGood): number {
  const per = rules.goods?.residentsPerUnit[good];
  if (!per || residents <= 0) return 0;
  return Math.ceil(residents / per);
}

/** Fait manger les maisons et calcule leurs besoins couverts. */
export function distributeFoodAndNeeds(state: GameState, rules: Rules, ctx: DayContext): void {
  const wasFamine = state.city.famine;
  let hungry = false;
  const g = rules.goods;
  const totalDays = Math.floor(state.tick / rules.time.ticksPerDay);
  const consumeToday = g !== undefined && totalDays % g.everyDays === 0;

  // Sources de nourriture en activité (orge, poisson, gibier, chèvres, pommes, légumes…).
  const sources = new Set(
    state.buildings
      .filter(
        (b) => getBuildingRule(rules, b.type).production?.resource === "food" && b.workers > 0,
      )
      .map((b) => b.type),
  );
  for (const house of state.buildings) {
    if (!isHouse(house, rules)) continue;
    const services = ctx.coverage.get(house.id) ?? new Set();
    const met: Need[] = DIRECT_NEEDS.filter((n) => services.has(n as ServiceKind));
    const pillars = CULTURE_SERVICES.filter((s) => services.has(s)).length;
    if (pillars >= CULTURE_PILLARS_NEEDED) met.push("culture");

    if (house.residents > 0) {
      const need = Math.ceil(house.residents / rules.food.residentsPerFoodUnit);
      if (house.pantry >= need) {
        house.pantry -= need;
        met.push("food");
        if (sources.size >= FEAST_SOURCES) met.push("feast");
      } else if (services.has("market")) {
        house.pantry = 0;
        hungry = true;
      }
    }
    for (const good of HOUSE_GOODS) {
      const need = goodsPerRound(rules, house.residents, good);
      if (need <= 0) continue;
      const have = house.goods[good] ?? 0;
      if (have <= 0) continue;
      met.push(good);
      if (consumeToday) house.goods[good] = Math.max(0, have - need);
    }
    house.needsMet = met;
  }

  state.city.famine = hungry && state.city.stock.food <= 0;
  if (state.city.famine && !wasFamine) ctx.events.push({ type: "famine" });
  if (!state.city.famine && wasFamine) ctx.events.push({ type: "famineEnded" });
}
