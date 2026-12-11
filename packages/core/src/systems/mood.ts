/**
 * Moral de la cité : le pivot de tout l'équilibre.
 *
 * Le moral « cible » additionne impôts, chômage, nourriture, maladies, loisirs,
 * salaires impayés, qualité des logements, froid de l'hiver et faveur des dieux. Le moral réel s'en rapproche de
 * quelques points par jour : le joueur voit venir la crise et peut réagir.
 *
 * Moral bas → grèves, émigration ; très bas → émeutes (voir unrest.ts).
 */

import { getDifficulty, getTaxSetting } from "../rules";
import type { Rules } from "../rules";
import { isHouse } from "../state";
import type { GameState } from "../state";
import { averageFavor } from "./religion";

export function computeMoodTarget(state: GameState, rules: Rules): number {
  const m = rules.mood;
  const city = state.city;
  const houses = state.buildings.filter((b) => isHouse(b, rules));
  const population = houses.reduce((s, h) => s + h.residents, 0);
  if (population === 0) return m.base;

  const taxDelta = getDifficulty(rules, city.difficulty).taxMoodDelta[city.taxSetting] ?? 0;
  let target = m.base + getTaxSetting(rules, city.taxSetting).mood + taxDelta;

  if (city.workforce > 0 && city.workforce >= m.unemploymentMinWorkforce) {
    const unemploymentPercent = Math.floor((city.unemployed * 100) / city.workforce);
    if (unemploymentPercent > m.unemploymentTolerancePercent) {
      target -= Math.min(
        m.unemploymentMaxPenalty,
        unemploymentPercent - m.unemploymentTolerancePercent,
      );
    } else if (unemploymentPercent <= 2) {
      target += m.fullEmploymentBonus;
    }
  }

  const fed = houses.reduce((s, h) => s + (h.needsMet.includes("food") ? h.residents : 0), 0);
  if (city.famine) target -= m.faminePenalty;
  else if (fed * 100 >= population * 80) target += m.wellFedBonus;

  const sick = houses.reduce((s, h) => s + h.sick, 0);
  const sickPercent = Math.floor((sick * 100) / population);
  target -= Math.min(m.sicknessMaxPenalty, sickPercent * m.sicknessPenaltyPerPercent);

  const entertained = houses.reduce(
    (s, h) => s + (h.needsMet.includes("leisure") ? h.residents : 0),
    0,
  );
  target += Math.floor((entertained * m.leisureMaxBonus) / population);

  if (city.treasury < 0) target -= m.unpaidWagesPenalty;

  const levels = houses.reduce((s, h) => s + h.level * h.residents, 0);
  target += Math.floor((levels * m.housingLevelBonus) / population);

  const cold = houses.reduce((s, h) => s + (h.needsMet.includes("heat") ? 0 : h.residents), 0);
  target -= Math.floor((cold * rules.seasons.coldMoodPenalty) / population);

  const r = rules.religion;
  if (r.maxFavor > 0) {
    target += Math.floor((averageFavor(state, rules) * r.favorMoodBonus) / r.maxFavor);
  }

  return clamp(target, 0, 100);
}

export function updateMood(state: GameState, rules: Rules): void {
  const target = computeMoodTarget(state, rules);
  const city = state.city;
  city.moodTarget = target;
  const delta = clamp(target - city.mood, -rules.mood.maxChangePerDay, rules.mood.maxChangePerDay);
  city.mood = clamp(city.mood + delta, 0, 100);
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}
