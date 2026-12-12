/**
 * Primitives de dessin isométrique, exprimées en coordonnées de TUILE
 * (x, y fractionnaires) et en hauteur en pixels.
 *
 * Convention d'éclairage : la face +y (à gauche à l'écran) est la plus sombre,
 * la face +x (à droite) intermédiaire, le dessus en pleine lumière.
 */

import type { Graphics } from "pixi.js";
import { grainTexture } from "./ground";
import { depthAt, projectRaw, tileToWorld, totalRotation } from "./iso";
import { beginSolid, endSolid, logPoint, recording } from "./record";
import { shade } from "./palette";

export const LEFT_SHADE = 0.72;
export const RIGHT_SHADE = 0.88;

/** Point du monde pour la tuile (tx, ty) surélevée de `lift` pixels. */
export function pt(tx: number, ty: number, lift = 0): number[] {
  const p = tileToWorld(tx, ty);
  if (recording()) {
    const raw = projectRaw(tx, ty);
    logPoint({
      rawX: raw.x,
      rawY: raw.y - lift,
      curX: p.x,
      curY: p.y - lift,
      depth: depthAt(tx, ty),
      lift,
    });
  }
  return [p.x, p.y - lift];
}

function poly(g: Graphics, color: number, ...points: number[][]): void {
  const flatPoints = points.flat();
  // Aplat, grain peint par-dessus (repère du monde), contour sombre fin.
  g.poly(flatPoints).fill({ color });
  g.poly(flatPoints).fill({ texture: grainTexture(), textureSpace: "global", alpha: 0.5 });
  g.poly(flatPoints).stroke({ width: 0.6, color: shade(color, 0.55), alpha: 0.7 });
}

/** Face orientée vers l'extérieur : dessinée seulement si elle regarde l'écran. */
function face(g: Graphics, color: number, ...points: number[][]): void {
  const f = points.flat();
  let a = 0;
  for (let i = 0; i < f.length; i += 2) {
    const j = (i + 2) % f.length;
    a += f[i]! * f[j + 1]! - f[j]! * f[i + 1]!;
  }
  if (a > 0) poly(g, color, ...points);
}

/**
 * Direction d'une face à l'écran. `dir` (repère des tuiles) : 0 = −y, 1 = +x,
 * 2 = +y, 3 = −x. Résultat : 1 = vers la droite, 2 = vers la gauche, 0 et 3 = arrière.
 */
function screenDir(dir: number): number {
  return (dir + totalRotation()) % 4;
}

const WALL_SHADE = [0.8, RIGHT_SHADE, LEFT_SHADE, 0.8];

/** Losange au sol. */
export function flat(
  g: Graphics,
  x: number,
  y: number,
  w: number,
  d: number,
  color: number,
  lift = 0,
): void {
  beginSolid(depthAt(x + w / 2, y + d / 2), lift < 8);
  poly(g, color, pt(x, y, lift), pt(x + w, y, lift), pt(x + w, y + d, lift), pt(x, y + d, lift));
  endSolid();
}

/** Pavé : les quatre murs (seuls ceux tournés vers l'écran sont tracés), puis le dessus. */
export function prism(
  g: Graphics,
  x: number,
  y: number,
  w: number,
  d: number,
  h: number,
  color: number,
  lift = 0,
): void {
  const top = lift + h;
  const c: Array<[number, number]> = [
    [x, y],
    [x + w, y],
    [x + w, y + d],
    [x, y + d],
  ];
  beginSolid(depthAt(x + w / 2, y + d / 2));
  for (let i = 0; i < 4; i++) {
    const [ax, ay] = c[i]!;
    const [bx, by] = c[(i + 1) % 4]!;
    face(
      g,
      shade(color, WALL_SHADE[screenDir(i)]!),
      pt(ax, ay, lift),
      pt(bx, by, lift),
      pt(bx, by, top),
      pt(ax, ay, top),
    );
  }
  poly(g, color, pt(x, y, top), pt(x + w, y, top), pt(x + w, y + d, top), pt(x, y + d, top));
  endSolid();
}

const SLOPE_SHADE = [0.8, 0.92, 1, 0.8];

/**
 * Toit à deux pans. `ridgeAlongX` : faîtage parallèle à l'axe x, sinon à l'axe y.
 * Pans et pignons sont tous décrits ; seuls ceux tournés vers l'écran sont tracés.
 */
export function gableRoof(
  g: Graphics,
  x: number,
  y: number,
  w: number,
  d: number,
  base: number,
  rise: number,
  roof: number,
  gable: number,
  ridgeAlongX: boolean,
): void {
  const o = 0.08; // débord du toit
  const top = base + rise;
  beginSolid(depthAt(x + w / 2, y + d / 2));
  let r1: number[];
  let r2: number[];
  if (ridgeAlongX) {
    r1 = pt(x - o, y + d / 2, top);
    r2 = pt(x + w + o, y + d / 2, top);
    face(
      g,
      shade(gable, WALL_SHADE[screenDir(1)]!),
      pt(x + w, y, base),
      pt(x + w, y + d, base),
      pt(x + w, y + d / 2, top),
    );
    face(
      g,
      shade(gable, WALL_SHADE[screenDir(3)]!),
      pt(x, y + d, base),
      pt(x, y, base),
      pt(x, y + d / 2, top),
    );
    face(
      g,
      shade(roof, SLOPE_SHADE[screenDir(0)]!),
      pt(x - o, y - o, base),
      pt(x + w + o, y - o, base),
      r2,
      r1,
    );
    face(
      g,
      shade(roof, SLOPE_SHADE[screenDir(2)]!),
      pt(x + w + o, y + d + o, base),
      pt(x - o, y + d + o, base),
      r1,
      r2,
    );
  } else {
    r1 = pt(x + w / 2, y - o, top);
    r2 = pt(x + w / 2, y + d + o, top);
    face(
      g,
      shade(gable, WALL_SHADE[screenDir(0)]!),
      pt(x, y, base),
      pt(x + w, y, base),
      pt(x + w / 2, y, top),
    );
    face(
      g,
      shade(gable, WALL_SHADE[screenDir(2)]!),
      pt(x + w, y + d, base),
      pt(x, y + d, base),
      pt(x + w / 2, y + d, top),
    );
    face(
      g,
      shade(roof, SLOPE_SHADE[screenDir(3)]!),
      pt(x - o, y + d + o, base),
      pt(x - o, y - o, base),
      r1,
      r2,
    );
    face(
      g,
      shade(roof, SLOPE_SHADE[screenDir(1)]!),
      pt(x + w + o, y - o, base),
      pt(x + w + o, y + d + o, base),
      r2,
      r1,
    );
  }
  g.moveTo(...(r1 as [number, number]))
    .lineTo(...(r2 as [number, number]))
    .stroke({ width: 1.5, color: shade(roof, 0.55) });
  endSolid();
}

const PYRAMID_SHADE = [0.8, RIGHT_SHADE + 0.08, LEFT_SHADE + 0.08, 0.65];

/** Toit en pyramide (tours, églises en bois debout). */
export function pyramidRoof(
  g: Graphics,
  x: number,
  y: number,
  w: number,
  d: number,
  base: number,
  rise: number,
  roof: number,
): void {
  beginSolid(depthAt(x + w / 2, y + d / 2));
  const apex = pt(x + w / 2, y + d / 2, base + rise);
  const c: Array<[number, number]> = [
    [x, y],
    [x + w, y],
    [x + w, y + d],
    [x, y + d],
  ];
  for (let i = 0; i < 4; i++) {
    const [ax, ay] = c[i]!;
    const [bx, by] = c[(i + 1) % 4]!;
    face(g, shade(roof, PYRAMID_SHADE[screenDir(i)]!), pt(ax, ay, base), pt(bx, by, base), apex);
  }
  endSolid();
}

/** Cylindre approximé (puits, tonneaux) : ellipse de côté puis dessus. */
export function cylinder(
  g: Graphics,
  cx: number,
  cy: number,
  radius: number,
  h: number,
  color: number,
  lift = 0,
): void {
  const c = tileToWorld(cx, cy);
  const rx = radius * 32 * 1.41;
  const ry = rx / 2;
  g.rect(c.x - rx, c.y - lift - h, rx * 2, h).fill({ color: shade(color, 0.8) });
  g.ellipse(c.x, c.y - lift, rx, ry).fill({ color: shade(color, 0.8) });
  g.ellipse(c.x, c.y - lift - h, rx, ry).fill({ color });
}

/** Sapin : tronc et deux étages de branches, avec de la neige l'hiver. */
export function pine(
  g: Graphics,
  tx: number,
  ty: number,
  scale: number,
  color: number,
  snowy: boolean,
): void {
  const c = tileToWorld(tx, ty);
  const h = 26 * scale;
  const w = 9 * scale;
  g.rect(c.x - 1.5 * scale, c.y - 5 * scale, 3 * scale, 6 * scale).fill({ color: 0x5a3d26 });
  for (let i = 0; i < 2; i++) {
    const base = c.y - 4 * scale - i * h * 0.32;
    const top = base - h * 0.62;
    const half = w * (1 - i * 0.28);
    g.poly([c.x - half, base, c.x + half, base, c.x, top]).fill({
      color: shade(color, 1 - i * 0.04),
    });
    g.poly([c.x, base, c.x + half, base, c.x, top]).fill({ color: shade(color, 0.82) });
    if (snowy) {
      g.poly([c.x - half * 0.45, top + h * 0.28, c.x + half * 0.45, top + h * 0.28, c.x, top]).fill(
        {
          color: 0xf2f6f8,
        },
      );
    }
  }
}

/** Rocher : polyèdre irrégulier. */
export function boulder(g: Graphics, tx: number, ty: number, scale: number, snowy: boolean): void {
  const c = tileToWorld(tx, ty);
  const s = scale;
  const top = c.y - 12 * s;
  g.poly([
    c.x - 11 * s,
    c.y,
    c.x - 8 * s,
    top + 3 * s,
    c.x - 1 * s,
    top,
    c.x + 1 * s,
    c.y + 2 * s,
  ]).fill({
    color: 0x8d8f8c,
  });
  g.poly([
    c.x + 1 * s,
    c.y + 2 * s,
    c.x - 1 * s,
    top,
    c.x + 8 * s,
    top + 4 * s,
    c.x + 11 * s,
    c.y - 1 * s,
  ]).fill({
    color: 0x6d706d,
  });
  if (snowy)
    g.poly([
      c.x - 8 * s,
      top + 3 * s,
      c.x - 1 * s,
      top,
      c.x + 8 * s,
      top + 4 * s,
      c.x,
      top + 5 * s,
    ]).fill({ color: 0xf2f6f8 });
}

/** Souche laissée par un bûcheron (l'arbre repoussera). */
export function stump(g: Graphics, tx: number, ty: number, snowy: boolean): void {
  cylinder(g, tx, ty, 0.09, 4, 0x7a5233);
  const top = tileToWorld(tx, ty);
  g.ellipse(top.x, top.y - 4, 3.6, 1.8).fill({ color: snowy ? 0xeef3f6 : 0xc49a62 });
}
