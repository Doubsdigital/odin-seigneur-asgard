/**
 * Réseau de chemins : voisins, cases d'accès d'un bâtiment, plus court chemin.
 *
 * Recherche en largeur (BFS) sur les cases de chemin, 4-connexité, ordre des
 * voisins fixe : le résultat est identique sur toutes les machines.
 */

import { isRoadType } from "../rules";
import type { Rules } from "../rules";
import { buildingAt, inBounds, tileIndex } from "../state";
import type { Building, GameState } from "../state";

/** Ordre fixe : est, sud, ouest, nord. */
export const DIRECTIONS: ReadonlyArray<readonly [number, number]> = [
  [1, 0],
  [0, 1],
  [-1, 0],
  [0, -1],
];

export function isRoad(state: GameState, rules: Rules, x: number, y: number): boolean {
  return isRoadType(rules, buildingAt(state, x, y)?.type ?? "");
}

/** Cases de chemin voisines d'une case. */
export function roadNeighbours(state: GameState, rules: Rules, x: number, y: number): number[] {
  const out: number[] = [];
  for (const [dx, dy] of DIRECTIONS) {
    if (isRoad(state, rules, x + dx, y + dy)) out.push(x + dx, y + dy);
  }
  return out;
}

/** Cases de chemin qui touchent l'emprise d'un bâtiment (portes d'entrée/sortie). */
export function accessTiles(state: GameState, rules: Rules, b: Building): number[] {
  const out: number[] = [];
  const push = (x: number, y: number): void => {
    if (isRoad(state, rules, x, y)) out.push(x, y);
  };
  for (let i = 0; i < b.size; i++) {
    push(b.x + i, b.y + b.size);
    push(b.x + b.size, b.y + i);
    push(b.x + i, b.y - 1);
    push(b.x - 1, b.y + i);
  }
  return out;
}

/**
 * Plus court chemin par les routes, des cases `from` vers l'une des cases `to`.
 * Renvoie la suite de cases [x0, y0, x1, y1, …] (départ et arrivée comprises),
 * ou null si aucun chemin de longueur ≤ `maxLength` n'existe.
 */
export function findRoadPath(
  state: GameState,
  rules: Rules,
  from: readonly number[],
  to: readonly number[],
  maxLength: number,
): number[] | null {
  if (from.length === 0 || to.length === 0) return null;
  const targets = new Set<number>();
  for (let i = 0; i < to.length; i += 2) targets.add(tileIndex(state, to[i]!, to[i + 1]!));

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
    if (targets.has(current)) return rebuild(state, previous, current);
    const d = depth.get(current)!;
    if (d >= maxLength) continue;
    const cx = current % state.width;
    const cy = Math.floor(current / state.width);
    for (const [dx, dy] of DIRECTIONS) {
      const nx = cx + dx;
      const ny = cy + dy;
      if (!inBounds(state, nx, ny) || !isRoad(state, rules, nx, ny)) continue;
      const next = tileIndex(state, nx, ny);
      if (depth.has(next)) continue;
      depth.set(next, d + 1);
      previous.set(next, current);
      queue.push(next);
    }
  }
  return null;
}

function rebuild(state: GameState, previous: Map<number, number>, end: number): number[] {
  const tiles: number[] = [];
  for (let i = end; i !== -1; i = previous.get(i) ?? -1) tiles.push(i);
  tiles.reverse();
  return tiles.flatMap((i) => [i % state.width, Math.floor(i / state.width)]);
}
