/** Projection isométrique 2:1 entre coordonnées de tuile et coordonnées du monde. */

export const TILE_W = 64;
export const TILE_H = 32;

export interface Vec {
  x: number;
  y: number;
}

/** Sommet nord d'une tuile (x, y) dans le repère du monde. */
export function tileToWorld(x: number, y: number): Vec {
  return { x: ((x - y) * TILE_W) / 2, y: ((x + y) * TILE_H) / 2 };
}

/** Tuile sous un point du monde. */
export function worldToTile(wx: number, wy: number): Vec {
  const a = wx / (TILE_W / 2);
  const b = wy / (TILE_H / 2);
  return { x: Math.floor((a + b) / 2), y: Math.floor((b - a) / 2) };
}

/** Losange d'une emprise de `size` tuiles à partir de (x, y), surélevé de `lift` pixels. */
export function footprint(x: number, y: number, size: number, lift = 0): number[] {
  const n = tileToWorld(x, y);
  const e = tileToWorld(x + size, y);
  const s = tileToWorld(x + size, y + size);
  const w = tileToWorld(x, y + size);
  return [n.x, n.y - lift, e.x, e.y - lift, s.x, s.y - lift, w.x, w.y - lift];
}
