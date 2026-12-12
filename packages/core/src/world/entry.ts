/**
 * Route d'entrée et de sortie (comme dans Zeus) : au début de la partie, une
 * route vient du bord est de la carte et repart par un autre bord. Les colons
 * et les marchands arrivent par l'entrée ; les émigrants partent par la sortie.
 * Une maison qui n'est pas reliée à cette route ne reçoit pas de colons.
 */

import type { Rules } from "../rules";
import { TERRAIN, tileIndex } from "../state";
import type { GameState } from "../state";
import { placeBuilding } from "../commands";
import { DIRECTIONS, accessTiles, isRoad } from "./roads";

function isWater(state: GameState, x: number, y: number): boolean {
  return state.terrain[tileIndex(state, x, y)] === TERRAIN.Water;
}

function columnClear(state: GameState, x: number, y0: number, y1: number): boolean {
  for (let y = Math.min(y0, y1); y <= Math.max(y0, y1); y++) if (isWater(state, x, y)) return false;
  return true;
}

/** Trace la route d'entrée et de sortie sur une carte neuve. */
export function layEntryRoad(state: GameState, rules: Rules): void {
  if (rules.map.entryRoad === false) return;
  const w = state.width;
  const h = state.height;
  const y0 = Math.floor(h / 2);
  // Vers l'ouest depuis le bord est, en s'arrêtant 3 cases avant le fjord.
  let west = 2;
  for (let x = w - 1; x >= 0; x--) {
    if (isWater(state, x, y0)) {
      west = x + 3;
      break;
    }
  }
  // Puis vers le sud (ou le nord) le long d'une colonne sans eau.
  let column = -1;
  let exitY = h - 1;
  for (const target of [h - 1, 0]) {
    for (let x = Math.min(west, w - 3); x <= w - 3; x++) {
      if (columnClear(state, x, y0, target)) {
        column = x;
        exitY = target;
        break;
      }
    }
    if (column >= 0) break;
  }
  const tiles: Array<[number, number]> = [];
  if (column < 0) {
    // Carte sans passage : l'entrée sert aussi de sortie.
    for (let x = w - 1; x >= Math.min(west, w - 3); x--) tiles.push([x, y0]);
    state.entry = { x: w - 1, y: y0 };
    state.exit = { x: w - 1, y: y0 };
  } else {
    for (let x = w - 1; x >= column; x--) tiles.push([x, y0]);
    const step = exitY > y0 ? 1 : -1;
    for (let y = y0 + step; y !== exitY + step; y += step) tiles.push([column, y]);
    state.entry = { x: w - 1, y: y0 };
    state.exit = { x: column, y: exitY };
  }
  layRoad(state, rules, tiles);
}

/** Pose une route gratuite (terrain défriché) sur ces cases. */
export function layRoad(state: GameState, rules: Rules, tiles: Array<[number, number]>): void {
  for (const [x, y] of tiles) {
    if (isWater(state, x, y) || state.occupancy[tileIndex(state, x, y)] !== 0) continue;
    state.terrain[tileIndex(state, x, y)] = TERRAIN.Grass;
    placeBuilding(state, rules, rules.roadBuildingId, x, y, true);
  }
}

/** Cases de route reliées à l'entrée de la carte (parcours en largeur). */
export function entryNetwork(state: GameState, rules: Rules): Set<number> {
  const seen = new Set<number>();
  if (!state.entry) return seen;
  const { x, y } = state.entry;
  if (!isRoad(state, rules, x, y)) return seen;
  const queue = [tileIndex(state, x, y)];
  seen.add(queue[0]!);
  for (let head = 0; head < queue.length; head++) {
    const i = queue[head]!;
    const cx = i % state.width;
    const cy = Math.floor(i / state.width);
    for (const [dx, dy] of DIRECTIONS) {
      const nx = cx + dx;
      const ny = cy + dy;
      if (nx < 0 || ny < 0 || nx >= state.width || ny >= state.height) continue;
      const n = tileIndex(state, nx, ny);
      if (seen.has(n) || !isRoad(state, rules, nx, ny)) continue;
      seen.add(n);
      queue.push(n);
    }
  }
  return seen;
}

/** Le bâtiment touche-t-il une route reliée à l'entrée ? */
export function linkedToEntry(
  state: GameState,
  rules: Rules,
  network: Set<number>,
  b: { x: number; y: number; size: number },
): boolean {
  const doors = accessTiles(state, rules, b as Parameters<typeof accessTiles>[2]);
  for (let i = 0; i < doors.length; i += 2) {
    if (network.has(tileIndex(state, doors[i]!, doors[i + 1]!))) return true;
  }
  return false;
}
