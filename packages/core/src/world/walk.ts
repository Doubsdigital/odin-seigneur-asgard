/**
 * Marche à pied hors des chemins (bûcherons, chasseurs, carriers…).
 *
 * On marche sur l'herbe, les souches et les chemins ; jamais sur l'eau, les
 * rochers, les arbres ni à travers un autre bâtiment (sauf le sien).
 * BFS 4-connexe à ordre fixe : déterministe.
 */

import { isRoadType } from "../rules";
import type { Rules } from "../rules";
import { inBounds, isOpenGround, tileIndex } from "../state";
import type { Building, GameState } from "../state";
import { DIRECTIONS } from "./roads";

/** Ids des cases de chemin (à calculer une fois par recherche). */
export function roadIds(state: GameState, rules: Rules): Set<number> {
  return new Set(state.buildings.filter((b) => isRoadType(rules, b.type)).map((b) => b.id));
}

export function isWalkable(
  state: GameState,
  roads: Set<number>,
  x: number,
  y: number,
  home?: Building,
): boolean {
  if (!inBounds(state, x, y)) return false;
  const i = tileIndex(state, x, y);
  const id = state.occupancy[i] ?? 0;
  if (id !== 0) return (home !== undefined && id === home.id) || roads.has(id);
  const t = state.terrain[i];
  return isOpenGround(t);
}

/** Cases de l'emprise d'un bâtiment, à plat [x, y, …]. */
export function footprintTiles(b: Building): number[] {
  const out: number[] = [];
  for (let dy = 0; dy < b.size; dy++)
    for (let dx = 0; dx < b.size; dx++) out.push(b.x + dx, b.y + dy);
  return out;
}

/**
 * Plus court chemin à pied depuis `from` jusqu'à une case qui satisfait `goal`.
 * Renvoie [x0, y0, …, xn, yn] ou null.
 */
export function findWalkPath(
  state: GameState,
  rules: Rules,
  from: readonly number[],
  goal: (x: number, y: number) => boolean,
  maxLength: number,
  home?: Building,
): number[] | null {
  const roads = roadIds(state, rules);
  const previous = new Map<number, number>();
  const depth = new Map<number, number>();
  const queue: number[] = [];
  for (let i = 0; i < from.length; i += 2) {
    const index = tileIndex(state, from[i]!, from[i + 1]!);
    if (depth.has(index)) continue;
    depth.set(index, 0);
    previous.set(index, -1);
    queue.push(index);
  }
  for (let head = 0; head < queue.length; head++) {
    const current = queue[head]!;
    const cx = current % state.width;
    const cy = Math.floor(current / state.width);
    if (goal(cx, cy)) {
      const tiles: number[] = [];
      for (let i = current; i !== -1; i = previous.get(i) ?? -1) tiles.push(i);
      tiles.reverse();
      return tiles.flatMap((i) => [i % state.width, Math.floor(i / state.width)]);
    }
    const d = depth.get(current)!;
    if (d >= maxLength) continue;
    for (const [dx, dy] of DIRECTIONS) {
      const nx = cx + dx;
      const ny = cy + dy;
      if (!isWalkable(state, roads, nx, ny, home)) continue;
      const next = tileIndex(state, nx, ny);
      if (depth.has(next)) continue;
      depth.set(next, d + 1);
      previous.set(next, current);
      queue.push(next);
    }
  }
  return null;
}
