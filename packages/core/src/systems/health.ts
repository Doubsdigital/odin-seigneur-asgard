/**
 * Santé : épidémies par maison.
 *
 * Le risque quotidien monte sans eau, sans guérisseur, en cas de famine ou de
 * surpopulation. Les malades ne travaillent pas (moins d'ouvriers) et, sans
 * guérisseur, une partie meurt chaque jour (moins d'habitants, moral en baisse).
 */

import { chancePerTenThousand } from "../rng";
import { getDifficulty, getHousingLevel } from "../rules";
import type { Rules } from "../rules";
import { isHouse } from "../state";
import type { GameState } from "../state";
import type { DayContext } from "./context";

export function updateHealth(state: GameState, rules: Rules, ctx: DayContext): void {
  const h = rules.health;
  const diseasePercent = getDifficulty(rules, state.city.difficulty).diseasePercent;
  let deaths = 0;

  for (const house of state.buildings) {
    if (!isHouse(house, rules) || house.residents === 0) continue;
    const level = getHousingLevel(rules, house.level);
    const met = house.needsMet;

    if (house.sick === 0) {
      let risk = level.diseaseBase;
      if (!met.includes("water")) risk += h.noWaterRisk;
      if (!met.includes("health")) risk += h.noHealerRisk;
      if (state.city.famine && !met.includes("food")) risk += h.famineRisk;
      if (house.residents >= level.capacity) risk += h.overcrowdedRisk;
      if (!met.includes("heat")) risk += rules.seasons.coldDiseaseRisk;
      // Le sauna divise le risque par deux.
      if (met.includes("bath")) risk = Math.floor(risk / 2);
      risk = Math.round((risk * diseasePercent) / 100);
      if (chancePerTenThousand(state, risk)) {
        house.sick = Math.max(1, Math.floor((house.residents * h.outbreakPercent) / 100));
        ctx.events.push({ type: "epidemic", buildingId: house.id, sick: house.sick });
      }
      continue;
    }

    const treated = met.includes("health");
    const died = treated ? 0 : Math.floor((house.sick * h.deathPercentUntreated) / 100);
    const recoveryPercent = treated ? h.recoveryPercentTreated : h.recoveryPercentUntreated;
    const recovered = Math.ceil(((house.sick - died) * recoveryPercent) / 100);
    house.sick = Math.max(0, house.sick - died - recovered);
    house.residents = Math.max(0, house.residents - died);
    deaths += died;
  }

  if (deaths > 0) ctx.events.push({ type: "deaths", count: deaths });
}
