/**
 * Partie automatique sans affichage, pour régler l'équilibrage.
 *
 *   pnpm simulate            → 5 ans, graine 1
 *   pnpm simulate 10 42      → 10 ans, graine 42
 *
 * Joue la « cité de référence » de @odin/data (construction progressive selon
 * l'or et les matériaux) et affiche un bilan par saison. Tourne avec le même
 * moteur que le jeu (et qu'un futur serveur).
 */

import {
  cityDefense,
  createGame,
  dateFromTick,
  getBuildingRule,
  isHouse,
  sanctuaryPercent,
  step,
} from "@odin/core";
import type { GameEventType } from "@odin/core";
import { ReferenceBuilder, defaultRules as rules, prepareReferenceMap } from "@odin/data";

const years = Number(process.argv[2] ?? 5);
const seed = Number(process.argv[3] ?? 1);
const difficulty = process.argv[4];

const state = createGame(rules, difficulty ? { seed, difficulty } : { seed });
prepareReferenceMap(state, rules);
const builder = new ReferenceBuilder();

const { ticksPerDay, daysPerMonth, monthsPerYear } = rules.time;
const ticksPerSeason = ticksPerDay * daysPerMonth * 3;
const totalTicks = ticksPerDay * daysPerMonth * monthsPerYear * years;
const counts = new Map<GameEventType, number>();

console.log(`Simulation : ${years} an(s), graine ${seed}, difficulté ${state.city.difficulty}\n`);
console.log(
  " An Mois  Pop Moral Trésor Nourr.  Bois Pierre   Fer Chôm. Vac. Malad. Grève Odin Thor Frey.",
);
for (let t = 0; t < totalTicks; t++) {
  if (t % ticksPerDay === 0) builder.buildAffordable(state, rules);
  for (const e of step(state, rules).events) counts.set(e.type, (counts.get(e.type) ?? 0) + 1);
  if ((t + 1) % ticksPerSeason === 0) {
    const d = dateFromTick(state.tick, rules);
    const c = state.city;
    const g = state.gods;
    const row = [
      d.year,
      d.month,
      c.population,
      c.mood,
      c.treasury,
      c.stock.food,
      c.stock.wood,
      c.stock.stone,
      c.stock.iron,
      c.unemployed,
      c.jobs - c.employed,
      c.sick,
      c.strikingBuildings,
      g.odin ?? 0,
      g.thor ?? 0,
      g.freyja ?? 0,
    ];
    const widths = [3, 5, 5, 6, 7, 7, 6, 7, 6, 6, 5, 7, 6, 5, 5, 6];
    console.log(
      `${row.map((v, i) => String(v).padStart(widths[i] ?? 6)).join("")}  ${state.city.lastMonth.balance}`,
    );
  }
}

const levels = state.buildings.filter((b) => isHouse(b, rules)).map((b) => b.level);
console.log(`\nNiveaux des maisons : ${levels.join(" ")}`);
const stock = state.city.stock;
console.log(
  `Laine ${stock.wool}, miel ${stock.honey}, hydromel ${stock.mead}, huile ${stock.oil}, armes ${stock.weapons} — notables : ${state.city.elite}`,
);
const missing = (b: (typeof state.buildings)[number]): string => {
  const next = rules.housingLevels[b.level + 1];
  return next
    ? next.needs.filter((n) => !b.needsMet.includes(n)).join("+") || `attrait ${b.appeal}`
    : "max";
};
console.log(
  "Manque pour monter :",
  state.buildings
    .filter((b) => isHouse(b, rules))
    .map((b) => `${b.level}:${missing(b)}`)
    .join(" "),
);
console.log(`Bâtiments restant à construire : ${builder.remaining(state)}`);
console.log(
  `Héros : ${state.heroes.map((h) => `${h.id} (${h.slain} abattus)`).join(", ") || "aucun"} — quêtes réussies : ${state.questsDone}`,
);
console.log(
  `Armée : ${state.huscarls} huscarls, ${state.drakkars} drakkars, défense ${cityDefense(state, rules)} — invasions repoussées : ${state.invasionsRepelled}`,
);
for (const b of state.buildings) {
  if (getBuildingRule(rules, b.type).sanctuary)
    console.log(`Sanctuaire ${b.type} : ${sanctuaryPercent(b, rules)} %`);
}
console.log(
  `Objectifs atteints : ${state.objectivesDone.join(", ") || "aucun"} → ${state.outcome}`,
);
console.log("Événements :", Object.fromEntries(counts));
