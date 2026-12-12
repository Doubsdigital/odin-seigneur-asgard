/**
 * Projection isométrique 2:1 entre coordonnées de tuile et coordonnées du monde,
 * avec rotation de la carte par quarts de tour.
 *
 * Deux rotations se cumulent :
 * - la rotation de la VUE (toute la carte tourne autour de son centre) ;
 * - une rotation LOCALE, le temps de dessiner un bâtiment tourné à la pose
 *   (il tourne autour du centre de son emprise).
 * Tout le dessin passe par `tileToWorld` / `pt` : il tourne donc d'un bloc.
 */

export const TILE_W = 64;
export const TILE_H = 32;

export interface Vec {
  x: number;
  y: number;
}

const view = { r: 0, size: 64 };
const local = { k: 0, cx: 0, cy: 0 };

/** Rotation de la vue (0–3) et côté de la carte (carte carrée). */
export function setViewRotation(r: number, mapSize: number): void {
  view.r = ((r % 4) + 4) % 4;
  view.size = mapSize;
}

export function viewRotation(): number {
  return view.r;
}

/** Rotation locale autour de (cx, cy), le temps de dessiner un bâtiment. */
export function setLocalRotation(k: number, cx = 0, cy = 0): void {
  local.k = ((k % 4) + 4) % 4;
  local.cx = cx;
  local.cy = cy;
}

/** Rotation totale en vigueur (vue + locale), pour choisir la face d'une image. */
export function totalRotation(): number {
  return (view.r + local.k) % 4;
}

/** Quart de tour d'un point autour de (cx, cy), `k` fois. */
export function turn(x: number, y: number, k: number, cx: number, cy: number): Vec {
  let dx = x - cx;
  let dy = y - cy;
  for (let i = 0; i < k; i++) {
    const t = dx;
    dx = -dy;
    dy = t;
  }
  return { x: cx + dx, y: cy + dy };
}

/** Coordonnées de tuile → coordonnées « vue » (après les deux rotations). */
export function toView(x: number, y: number): Vec {
  const p = local.k ? turn(x, y, local.k, local.cx, local.cy) : { x, y };
  const c = view.size / 2;
  return view.r ? turn(p.x, p.y, view.r, c, c) : p;
}

/** Coordonnées « vue » → coordonnées de tuile (rotation de la vue seulement). */
export function fromView(u: number, v: number): Vec {
  const c = view.size / 2;
  return view.r ? turn(u, v, 4 - view.r, c, c) : { x: u, y: v };
}

/** Projection sans aucune rotation (le dessin tel qu'il a été conçu). */
export function projectRaw(x: number, y: number): Vec {
  return { x: ((x - y) * TILE_W) / 2, y: ((x + y) * TILE_H) / 2 };
}

/** Point (x, y) de tuile dans le repère du monde. */
export function tileToWorld(x: number, y: number): Vec {
  const v = toView(x, y);
  return projectRaw(v.x, v.y);
}

/** Tuile sous un point du monde. */
export function worldToTile(wx: number, wy: number): Vec {
  const a = wx / (TILE_W / 2);
  const b = wy / (TILE_H / 2);
  const t = fromView((a + b) / 2, (b - a) / 2);
  return { x: Math.floor(t.x), y: Math.floor(t.y) };
}

/** Profondeur d'affichage d'un point (plus grand = plus près de l'écran). */
export function depthAt(x: number, y: number): number {
  const v = toView(x, y);
  return v.x + v.y;
}

/** Profondeur d'une emprise : celle de son coin le plus proche de l'écran. */
export function footprintDepth(x: number, y: number, size: number): number {
  return Math.max(
    depthAt(x, y),
    depthAt(x + size, y),
    depthAt(x + size, y + size),
    depthAt(x, y + size),
  );
}

/** Coin le plus bas à l'écran d'une emprise (où l'on pose une image). */
export function southCorner(x: number, y: number, size: number): Vec {
  const corners: Array<[number, number]> = [
    [x, y],
    [x + size, y],
    [x + size, y + size],
    [x, y + size],
  ];
  let best = corners[0]!;
  for (const c of corners) if (depthAt(c[0], c[1]) > depthAt(best[0], best[1])) best = c;
  return tileToWorld(best[0], best[1]);
}

/** Coin le plus haut à l'écran d'une tuile. */
export function northCorner(x: number, y: number): Vec {
  const corners: Array<[number, number]> = [
    [x, y],
    [x + 1, y],
    [x + 1, y + 1],
    [x, y + 1],
  ];
  let best = corners[0]!;
  for (const c of corners) if (depthAt(c[0], c[1]) < depthAt(best[0], best[1])) best = c;
  return tileToWorld(best[0], best[1]);
}

/** Losange d'une emprise de `size` tuiles à partir de (x, y), surélevé de `lift` pixels. */
export function footprint(x: number, y: number, size: number, lift = 0): number[] {
  const n = tileToWorld(x, y);
  const e = tileToWorld(x + size, y);
  const s = tileToWorld(x + size, y + size);
  const w = tileToWorld(x, y + size);
  return [n.x, n.y - lift, e.x, e.y - lift, s.x, s.y - lift, w.x, w.y - lift];
}
