/** Accès routier : un bâtiment fonctionne s'il touche une route (côté, pas diagonale). */

import { isRoadType } from "../rules";
import type { Rules } from "../rules";
import { buildingAt } from "../state";
import type { Building, GameState } from "../state";

export function refreshRoadAccess(state: GameState, rules: Rules): void {
  for (const b of state.buildings) {
    b.hasRoad = isRoadType(rules, b.type) || touchesRoad(state, rules, b);
  }
}

function touchesRoad(state: GameState, rules: Rules, b: Building): boolean {
  for (let i = 0; i < b.size; i++) {
    const neighbours: Array<[number, number]> = [
      [b.x + i, b.y - 1],
      [b.x + i, b.y + b.size],
      [b.x - 1, b.y + i],
      [b.x + b.size, b.y + i],
    ];
    for (const [x, y] of neighbours) {
      if (isRoadType(rules, buildingAt(state, x, y)?.type ?? "")) return true;
    }
  }
  return false;
}
