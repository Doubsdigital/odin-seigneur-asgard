/**
 * Partie automatique sans affichage, pour régler l'équilibrage.
 *
 *   pnpm simulate            → 5 ans, graine 1
 *   pnpm simulate 10 42      → 10 ans, graine 42
 *
 * Bâtit un village type puis affiche un bilan par saison. Tourne avec le même
 * moteur que le jeu (et qu'un futur serveur).
 */

import { TERRAIN, applyCommand, createGame, dateFromTick, step } from "@odin/core";
import type { GameEventType } from "@odin/core";
import { defaultRules as rules } from "@odin/data";

const years = Number(process.argv[2] ?? 5);
const seed = Number(process.argv[3] ?? 1);

const state = createGame(rules, { seed });
state.terrain = state.terrain.map(() => TERRAIN.Grass);
const build = (building: string, x: number, y: number): void => {
  const result = applyCommand(state, rules, { type: "build", building, x, y });
  if (!result.ok) console.warn(`Construction refusée (${building} en ${x},${y}) : ${result.error}`);
};

for (let x = 0; x < 40; x++) build("road", x, 10);
for (let i = 0; i < 12; i++) build("house", i * 2, 8);
build("well", 24, 9);
build("well", 8, 11);
build("market", 26, 8);
build("barley_farm", 0, 11);
build("barley_farm", 3, 11);
build("healer_hut", 28, 8);
build("mead_hall", 30, 7);
build("guard_post", 33, 9);

const { ticksPerDay, daysPerMonth, monthsPerYear } = rules.time;
const ticksPerSeason = ticksPerDay * daysPerMonth * 3;
const totalTicks = ticksPerDay * daysPerMonth * monthsPerYear * years;
const counts = new Map<GameEventType, number>();

console.log(`Simulation : ${years} an(s), graine ${seed}\n`);
console.log("Année Mois  Pop  Moral  Trésor  Grenier  Chôm.  Vacants  Malades  Grèves");
for (let t = 0; t < totalTicks; t++) {
  for (const e of step(state, rules).events) counts.set(e.type, (counts.get(e.type) ?? 0) + 1);
  if ((t + 1) % ticksPerSeason === 0) {
    const d = dateFromTick(state.tick, rules);
    const c = state.city;
    console.log(
      [
        d.year,
        d.month,
        c.population,
        c.mood,
        c.treasury,
        c.foodStock,
        c.unemployed,
        c.jobs - c.employed,
        c.sick,
        c.strikingBuildings,
      ]
        .map((v, i) => String(v).padStart(i < 2 ? 5 : 7))
        .join(""),
    );
  }
}

const levels = state.buildings.filter((b) => b.type === rules.houseBuildingId).map((b) => b.level);
console.log(`\nNiveaux des maisons : ${levels.join(" ")}`);
console.log("Événements :", Object.fromEntries(counts));
