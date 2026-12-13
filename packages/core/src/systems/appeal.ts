/**
 * Attrait du quartier (la « desirability » de Zeus).
 *
 * Chaque bâtiment qui a une règle `appeal` ajoute sa valeur aux maisons
 * voisines, en diminuant avec la distance (0 au-delà de `range`). Les jardins
 * et pierres runiques embellissent ; carrières, mines et ateliers enlaidissent.
 * La vue sur l'eau et la forêt proche ajoutent un petit bonus.
 *
 * Une maison ne peut atteindre (ni garder) un niveau que si l'attrait de son
 * quartier atteint le minimum du niveau.
 */

import { getBuildingRule } from "../rules";
import type { Rules } from "../rules";
import { TERRAIN, isHouse, isPaved, terrainAt } from "../state";
import type { Building, GameState } from "../state";

/** Distance en cases entre deux emprises (0 = elles se touchent ou se chevauchent). */
export function footprintDistance(a: Building, b: Building): number {
  const dx = Math.max(0, a.x - (b.x + b.size - 1), b.x - (a.x + a.size - 1));
  const dy = Math.max(0, a.y - (b.y + b.size - 1), b.y - (a.y + a.size - 1));
  return Math.max(dx, dy);
}

/** Contribution d'un bâtiment à une distance donnée. */
export function appealAt(value: number, range: number, distance: number): number {
  if (distance > range) return 0;
  return Math.round((value * (range + 1 - distance)) / (range + 1));
}

/** Bonus du paysage : eau et forêt dans le rayon. */
function landscape(state: GameState, rules: Rules, house: Building): number {
  const conf = rules.appeal;
  if (!conf) return 0;
  let water = false;
  let forest = false;
  for (let y = house.y - conf.range; y < house.y + house.size + conf.range; y++) {
    for (let x = house.x - conf.range; x < house.x + house.size + conf.range; x++) {
      const t = terrainAt(state, x, y);
      if (t === TERRAIN.Water) water = true;
      else if (t === TERRAIN.Forest) forest = true;
    }
  }
  return (water ? conf.waterBonus : 0) + (forest ? conf.forestBonus : 0);
}

export function computeAppeal(state: GameState, rules: Rules): void {
  // Une avenue encore en chantier n'embellit rien.
  const sources = state.buildings.filter(
    (b) => getBuildingRule(rules, b.type).appeal && isPaved(b, rules),
  );
  for (const house of state.buildings) {
    if (!isHouse(house, rules)) continue;
    let total = landscape(state, rules, house);
    for (const s of sources) {
      const appeal = getBuildingRule(rules, s.type).appeal;
      if (appeal) total += appealAt(appeal.value, appeal.range, footprintDistance(house, s));
    }
    house.appeal = total;
  }
}
