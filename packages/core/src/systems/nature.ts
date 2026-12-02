/**
 * Nature vivante : les cerfs errent près des forêts (proies des chasseurs) et
 * les souches laissées par les bûcherons repoussent en arbres.
 */

import { nextInt } from "../rng";
import type { Rules } from "../rules";
import { TERRAIN, terrainAt, tileIndex } from "../state";
import type { GameState } from "../state";
import { DIRECTIONS } from "../world/roads";
import { isWalkable, roadIds } from "../world/walk";

/** Une case d'herbe libre, au bord d'une forêt ? */
function nearForest(state: GameState, x: number, y: number): boolean {
  for (const [dx, dy] of DIRECTIONS) {
    if (terrainAt(state, x + dx, y + dy) === TERRAIN.Forest) return true;
  }
  return false;
}

/** Chaque tick : déplacement des cerfs. */
export function moveAnimals(state: GameState, rules: Rules): void {
  const nature = rules.nature;
  if (!nature || state.animals.length === 0) return;
  let roads: Set<number> | undefined;
  for (const a of state.animals) {
    if (a.hunted) continue;
    a.progress++;
    if (a.progress < nature.animalTicksPerTile) continue;
    a.progress = 0;
    a.x = a.nx;
    a.y = a.ny;
    // Broute un moment, puis fait un pas (sans s'éloigner des bois, ni marcher sur les chemins).
    if (nextInt(state, 4) !== 0) continue;
    roads ??= roadIds(state, rules);
    const [dx, dy] = DIRECTIONS[nextInt(state, 4)]!;
    const x = a.x + dx;
    const y = a.y + dy;
    if (!isWalkable(state, roads, x, y) || state.occupancy[tileIndex(state, x, y)] !== 0) continue;
    if (!nearForest(state, x, y) && nextInt(state, 3) !== 0) continue;
    a.nx = x;
    a.ny = y;
  }
}

/** Chaque jour : naissance de gibier, repousse des arbres. */
export function updateNature(state: GameState, rules: Rules): void {
  const nature = rules.nature;
  if (!nature) return;

  // Repousse : [index, tick, …].
  const keep: number[] = [];
  for (let i = 0; i < state.regrowth.length; i += 2) {
    const index = state.regrowth[i]!;
    const at = state.regrowth[i + 1]!;
    if (at > state.tick) {
      keep.push(index, at);
      continue;
    }
    if (state.terrain[index] === TERRAIN.Stump) {
      state.terrain[index] = TERRAIN.Forest;
      state.revision++;
    }
  }
  state.regrowth = keep;

  // Un cerf de plus par jour, au bord d'une forêt, tant qu'il en manque.
  if (state.animals.length >= nature.maxAnimals) return;
  const roads = roadIds(state, rules);
  for (let attempt = 0; attempt < 40; attempt++) {
    const x = nextInt(state, state.width);
    const y = nextInt(state, state.height);
    if (!isWalkable(state, roads, x, y) || state.occupancy[tileIndex(state, x, y)] !== 0) continue;
    if (!nearForest(state, x, y)) continue;
    state.animals.push({ id: state.nextAnimalId++, x, y, nx: x, ny: y, progress: 0, hunted: 0 });
    return;
  }
}

/** Un arbre abattu devient une souche, qui repoussera. */
export function fellTree(state: GameState, rules: Rules, index: number): void {
  if (state.terrain[index] !== TERRAIN.Forest) return;
  state.terrain[index] = TERRAIN.Stump;
  state.revision++;
  const days = rules.nature?.regrowDays ?? 30;
  state.regrowth.push(index, state.tick + days * rules.time.ticksPerDay);
}
