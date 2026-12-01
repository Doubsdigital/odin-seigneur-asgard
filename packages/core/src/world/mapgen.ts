/**
 * Génération de carte déterministe à partir d'une graine :
 * un fjord qui serpente, des forêts et des affleurements rocheux.
 */

import { nextInt } from "../rng";
import type { RngHolder } from "../rng";
import { TERRAIN } from "../state";
import type { Terrain } from "../state";

export function generateTerrain(width: number, height: number, rng: RngHolder): Terrain[] {
  const terrain: Terrain[] = new Array<Terrain>(width * height).fill(TERRAIN.Grass);
  const set = (x: number, y: number, t: Terrain): void => {
    if (x >= 0 && y >= 0 && x < width && y < height) terrain[y * width + x] = t;
  };

  // Fjord : une bande d'eau qui serpente du nord au sud.
  let riverX = Math.floor(width / 4) + nextInt(rng, Math.max(1, Math.floor(width / 4)));
  for (let y = 0; y < height; y++) {
    const riverWidth = 2 + nextInt(rng, 2);
    for (let i = 0; i < riverWidth; i++) set(riverX + i, y, TERRAIN.Water);
    riverX = Math.max(1, Math.min(width - 4, riverX + nextInt(rng, 3) - 1));
  }

  scatterClusters(
    rng,
    width,
    height,
    Math.floor((width * height) / 300),
    4,
    TERRAIN.Forest,
    terrain,
    set,
  );
  scatterClusters(
    rng,
    width,
    height,
    Math.floor((width * height) / 900),
    2,
    TERRAIN.Rock,
    terrain,
    set,
  );
  return terrain;
}

function scatterClusters(
  rng: RngHolder,
  width: number,
  height: number,
  count: number,
  maxRadius: number,
  type: Terrain,
  terrain: Terrain[],
  set: (x: number, y: number, t: Terrain) => void,
): void {
  for (let c = 0; c < count; c++) {
    const cx = nextInt(rng, width);
    const cy = nextInt(rng, height);
    const radius = 1 + nextInt(rng, maxRadius);
    for (let dy = -radius; dy <= radius; dy++) {
      for (let dx = -radius; dx <= radius; dx++) {
        if (dx * dx + dy * dy > radius * radius) continue;
        const x = cx + dx;
        const y = cy + dy;
        if (terrain[y * width + x] !== TERRAIN.Grass) continue;
        if (nextInt(rng, 100) < 70) set(x, y, type);
      }
    }
  }
}
